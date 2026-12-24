import { utils } from '@start9labs/start-sdk'
import { socksHostId, socksPort } from 'tor-startos/startos/utils'
import { floweeConfFile } from './fileModels/flowee.conf'
import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  apiPort,
  GetBlockchainInfo,
  GetPeerInfo,
  hubCliArgs,
  mainMounts,
  networkDir,
  networkFlag,
  peerHostId,
  peerInterfaceId,
  peerPort,
  rootDir,
  rpcPort,
} from './utils'

/**
 * Where `FloweeServiceApplication` puts the indexer's log — Qt's
 * `AppDataLocation` for organization "flowee", application "indexer".
 */
const indexerLog = '/root/.local/share/flowee/indexer/indexer.log'

/**
 * The last chipnet block Flowee 2026.05.2 accepts. The rules of the network's
 * 15 November 2026 upgrade apply from the next one on, and this version does
 * not have them, so it stops here for good.
 */
const lastChipnetBlock = 332_450

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup ========================
   */
  console.info(i18n('Starting Flowee the Hub!'))

  // Watched, so changing any of these restarts the node with new arguments.
  // Deliberately narrow: `reindex` and `fullySynced` are written from inside
  // this function, and watching them would restart the service in a loop.
  const settings = await storeJson
    .read((s) => ({
      network: s.network,
      torProxyAll: s.torProxyAll,
      torIsolation: s.torIsolation,
      advertiseClearnetInbound: s.advertiseClearnetInbound,
    }))
    .const(effects)
  if (!settings) throw new Error('No store')
  const { network, torProxyAll, torIsolation, advertiseClearnetInbound } =
    settings

  const startup = await storeJson
    .read((s) => ({ network: s.network, reindex: s.reindex }))
    .once()
  if (!startup) throw new Error('No store')
  let pendingReindex =
    startup.network === network && startup.reindex
      ? { request: startup.reindex, started: false }
      : null

  if (!(await floweeConfFile.read().const(effects)))
    throw new Error('No flowee.conf')

  const netFlag = networkFlag[network]

  // Last block height the sync check saw change, for the stall check below.
  const STALL_MS = 30 * 60_000
  let lastBlocks = { height: -1, since: Date.now() }

  // Tor SOCKS over the bridge; an absent tor is just a refused connection. Only
  // the port is watched: the bridge host differs between the tor binding and
  // the fallback, and that alone must not restart the node.
  const torPort = await utils.Watchable.combine(
    effects,
    [
      sdk.host.getBridgeAddress(effects, {
        packageId: 'tor',
        hostId: socksHostId,
        internalPort: socksPort,
        fallbackPort: socksPort,
      }),
    ],
    ([address]) => new URL(`socks5://${address}`).port,
  ).const()
  // The hub refuses to start on a hostname in -proxy, so the host is the OS IP.
  const torSocks = `${await sdk.getOsIp(effects)}:${torPort}`

  // Tracked dynamically for the health check, so tor coming and going does not
  // restart the node.
  let torInstalled = false
  let torRunning = false
  sdk.getStatus(effects, { packageId: 'tor' }).onChange((status) => {
    torInstalled = status !== null
    torRunning = status?.desired.main === 'running'
    return { cancel: false }
  })

  // The public addresses peers could dial. Onion addresses are deliberately
  // absent: the hub understands only v2 onions and refuses to start if it is
  // handed a v3 one.
  const externalip = advertiseClearnetInbound
    ? ((await sdk.host
        .getOwn(effects, peerHostId, (host) =>
          Object.values(host?.bindings ?? {})
            .flatMap((b) => Object.values(b.interfaces))
            .find((i) => i.id === peerInterfaceId)
            ?.addressInfo.public.filter({ kind: 'ip' })
            .format(),
        )
        .const()) ?? [])
    : []

  const hubArgs = [
    `-conf=${rootDir}/flowee.conf`,
    `-datadir=${rootDir}`,
    `-rpcport=${rpcPort}`,
    `-port=${peerPort}`,
    `-proxyrandomize=${torIsolation ? 1 : 0}`,
    ...(torProxyAll ? [`-proxy=${torSocks}`] : []),
    ...(netFlag ? [netFlag] : []),
    ...externalip.map((ip) => `-externalip=${ip}`),
  ]

  const nodeSub = sdk.SubContainer.of(
    effects,
    { imageId: 'flowee' },
    mainMounts,
    'flowee-sub',
  )

  const rpcCall = (method: string, abort?: AbortSignal) =>
    nodeSub.exec([...hubCliArgs(network), method], { abort })

  const getBlockchainInfo = async (
    signal?: AbortSignal,
  ): Promise<GetBlockchainInfo | null> => {
    const res = await rpcCall('getblockchaininfo', signal)
    if (res.exitCode !== 0) return null
    try {
      return JSON.parse(res.stdout.toString())
    } catch {
      return null
    }
  }

  const recordSyncStatus = async (
    fullySynced: boolean,
    signal: AbortSignal,
  ) => {
    let notify = false
    await storeJson.update(effects, (current) => {
      if (
        signal.aborted ||
        current?.network !== network ||
        current.reindex ||
        current.fullySynced === fullySynced
      ) {
        return null
      }
      notify = fullySynced
      return { ...current, fullySynced }
    })
    if (notify && !signal.aborted) {
      // Notification delivery never gates the sync check.
      void sdk.notification
        .create(effects, {
          level: 'success',
          title: i18n('Sync Complete'),
          message: i18n('The blockchain is fully synced.'),
        })
        .catch(console.error)
    }
  }

  /**
   * ======================== Daemons ========================
   */

  return sdk.Daemons.of(effects)
    .addOneshot('nocow', {
      subcontainer: nodeSub,
      exec: {
        // Blockchain files are written sequentially and rewritten in place,
        // which fragments badly under btrfs copy-on-write. chattr fails
        // harmlessly on filesystems that have no such attribute.
        command: ['sh', '-c', `chattr -R +C ${rootDir} 2>/dev/null || true`],
      },
      requires: [],
    })
    .addDaemon('primary', {
      subcontainer: nodeSub,
      exec: {
        // Read again on every launch. With `fn`, a stop that arrives while the
        // SDK launches the hub would not reach it.
        get command(): [string, ...string[]] {
          return [
            'hub',
            ...hubArgs,
            ...(pendingReindex && !pendingReindex.started ? ['-reindex'] : []),
          ]
        },
        sigtermTimeout: 300_000,
      },
      ready: {
        display: 'RPC',
        fn: async (signal) => {
          if (!(await getBlockchainInfo(signal)) || signal.aborted) {
            return {
              message: i18n('The Flowee RPC interface is not ready'),
              result: 'starting',
            }
          }

          // The Hub resumes an unfinished reindex after RPC warmup.
          if (pendingReindex) {
            const { request } = pendingReindex
            pendingReindex.started = true
            await storeJson.update(effects, (current) => {
              if (
                signal.aborted ||
                current?.network !== network ||
                current.reindex !== request
              ) {
                return null
              }
              return { ...current, reindex: false }
            })
            if (!signal.aborted) pendingReindex = null
          }

          return {
            message: i18n('The Flowee RPC interface is ready'),
            result: 'success',
          }
        },
      },
      requires: ['nocow'],
    })
    .addHealthCheck('flowee-api', {
      ready: {
        display: i18n('Flowee API'),
        fn: () =>
          sdk.healthCheck.checkPortListening(effects, apiPort, {
            successMessage: i18n('The Flowee API is accepting connections'),
            errorMessage: i18n('The Flowee API is not accepting connections'),
          }),
      },
      requires: ['primary'],
    })
    .addHealthCheck('sync-progress', {
      ready: {
        display: i18n('Blockchain Sync'),
        trigger: sdk.trigger.statusTrigger(30_000, { starting: 5_000 }),
        fn: async (signal) => {
          const info = await getBlockchainInfo(signal)
          if (!info || signal.aborted)
            return { message: i18n('Waiting for the node'), result: 'starting' }

          // A local miner can extend a branch incompatible with Chipnet.
          if (network === 'chipnet' && info.blocks >= lastChipnetBlock) {
            await recordSyncStatus(false, signal)
            return {
              message: i18n(
                'Stopped at block ${height}: this Flowee version does not have the rules that Chipnet uses from the next block on. A reindex does not help.',
                { height: String(lastChipnetBlock) },
              ),
              result: 'failure',
            }
          }

          const percentage = (info.verificationprogress * 100).toFixed(2)

          // A Hub that rejects a block on a database fault keeps its RPC up and
          // its headers current, so without this it reads as "syncing" forever.
          const now = Date.now()
          if (info.blocks !== lastBlocks.height) {
            lastBlocks = { height: info.blocks, since: now }
          } else if (
            info.headers - info.blocks > 2 &&
            now - lastBlocks.since > STALL_MS
          ) {
            return {
              message: i18n(
                'Stopped at block ${height}: no new block validated for 30 minutes. Check the logs, and run Reindex Blockchain if they show a database error.',
                { height: String(info.blocks) },
              ),
              result: 'failure',
            }
          }

          // The hub reports initialblockdownload purely as "the header chain is
          // more than 1000 blocks ahead", so it clears well before the last
          // blocks land — and before any block has landed at all on a fresh
          // datadir. Hold "syncing" until the chain has actually caught up.
          if (
            info.initialblockdownload ||
            info.blocks <= 0 ||
            info.headers - info.blocks > 2 ||
            info.verificationprogress < 0.9999
          ) {
            return {
              message: i18n('Syncing blocks...${percentage}%', { percentage }),
              result: 'loading',
            }
          }

          await recordSyncStatus(true, signal)
          return {
            message: i18n('Flowee is fully synced'),
            result: 'success',
          }
        },
      },
      requires: ['primary'],
    })
    .addHealthCheck('peer-connections', {
      ready: {
        display: i18n('Peer Connections'),
        fn: async () => {
          const res = await rpcCall('getpeerinfo')
          if (res.exitCode !== 0)
            return { message: i18n('Waiting for the node'), result: 'starting' }

          let peers: GetPeerInfo
          try {
            peers = JSON.parse(res.stdout.toString())
          } catch {
            return { message: i18n('Waiting for the node'), result: 'starting' }
          }

          if (peers.length === 0)
            return { message: i18n('No peers connected'), result: 'loading' }

          const inbound = peers.filter((p) => p.inbound).length
          return {
            message: i18n('${outbound} outbound, ${inbound} inbound', {
              outbound: String(peers.length - inbound),
              inbound: String(inbound),
            }),
            result: peers.length < 3 ? 'loading' : 'success',
          }
        },
      },
      requires: ['primary'],
    })
    .addHealthCheck('tor', {
      ready: {
        display: 'Tor',
        // A failure here waits on the user; retrying every second only floods the log.
        trigger: sdk.trigger.statusTrigger(30_000, { starting: 1_000 }),
        fn: () => {
          if (!torProxyAll)
            return {
              result: 'disabled',
              message: i18n('Peer traffic is not routed through Tor'),
            }
          if (!torInstalled)
            return { result: 'failure', message: i18n('Tor is not installed') }
          if (!torRunning)
            return { result: 'failure', message: i18n('Tor is not running') }
          return {
            result: 'success',
            message: torIsolation
              ? i18n('Peer traffic is routed through Tor, one circuit per peer')
              : i18n('Peer traffic is routed through Tor'),
          }
        },
      },
      requires: [],
    })
    .addHealthCheck('clearnet', {
      ready: {
        display: i18n('Clearnet'),
        fn: () => ({
          result: 'success',
          message: externalip.length
            ? i18n('Inbound and outbound connections')
            : i18n(
                'Outbound only. Advertise a public address to enable inbound.',
              ),
        }),
      },
      requires: [],
    })
    .addDaemon('indexer', {
      subcontainer: nodeSub,
      exec: {
        // Two dashes: the indexer parses its arguments with Qt, which reads
        // `-datadir=X` as the short option `-d` with the value `atadir=X` and
        // silently indexes into a relative path outside the volume. It also has
        // no notion of networks, so it is pointed at the Hub's directory for the
        // active one rather than replaying every chain into one index.
        command: ['indexer', `--datadir=${networkDir(network)}`],
        sigtermTimeout: 30_000,
      },
      ready: {
        display: i18n('Transaction Indexer'),
        trigger: sdk.trigger.statusTrigger(30_000, {
          starting: 5_000,
          failure: 5_000,
        }),
        fn: async () => {
          // The indexer reports progress only to its log file: it logs the
          // height it resumed from on connecting to the hub, then each block it
          // replays.
          const res = await nodeSub.exec([
            'sh',
            '-c',
            `tail -50 ${indexerLog} 2>/dev/null || true`,
          ])
          const lines = res.stdout.toString().split('\n')

          let indexed: number | null = null
          for (const line of lines) {
            const progress = line.match(/Processing block\s+(\d+)/i)
            if (progress) indexed = Number(progress[1])
            const resumed = line.match(/TxDB:\s*(\d+)/i)
            if (resumed && indexed === null) indexed = Number(resumed[1])
          }

          if (indexed === null)
            return {
              message: i18n('Waiting for the transaction indexer'),
              result: 'starting',
            }

          const tip = (await getBlockchainInfo())?.blocks
          if (!tip)
            return {
              message: i18n('Transaction index at block ${indexed}', {
                indexed: indexed.toLocaleString(),
              }),
              result: 'loading',
            }

          if (indexed >= tip)
            return {
              message: i18n('Transaction index is up to date'),
              result: 'success',
            }

          return {
            message: i18n(
              'Building the transaction index — block ${indexed} of ${tip}',
              { indexed: indexed.toLocaleString(), tip: tip.toLocaleString() },
            ),
            result: 'loading',
          }
        },
      },
      requires: ['primary'],
    })
})
