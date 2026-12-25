import { FileHelper, T, z } from '@start9labs/start-sdk'
import { parse as parseIni, stringify as stringifyIni } from 'ini'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { apiPort } from '../utils'

// INI coercion helpers: INI parsing returns strings, and duplicate keys produce
// arrays.

const iniString = z
  .union([z.array(z.string()).transform((a) => a.at(-1)!), z.string()])
  .optional()
  .catch(undefined)

const iniStringArray = z
  .union([z.array(z.string()), z.string().transform((s) => [s])])
  .optional()
  .catch(undefined)

const iniNumber = z
  .union([
    z.array(z.string()).transform((a) => Number(a.at(-1))),
    z.string().transform(Number),
    z.number(),
  ])
  .pipe(z.number())
  .optional()
  .catch(undefined)

const iniBoolean = z
  .union([
    z.string().transform((s) => !!Number(s)),
    z.number().transform((n) => !!n),
    z.boolean(),
  ])
  .optional()
  .catch(undefined)

export const shape = z.looseObject({
  // RPC. The hub falls back to cookie auth whenever rpcpassword is empty,
  // which is how the package's own hub-cli calls authenticate; user and
  // dependent credentials are hashed rpcauth entries.
  rpcuser: z.undefined().optional().catch(undefined),
  rpcpassword: z.undefined().optional().catch(undefined),
  rpcauth: iniStringArray,
  server: z.literal(true).catch(true),
  rpcbind: iniString,
  rpcallowip: iniString,
  rpcport: iniNumber,
  rpcthreads: iniNumber,
  rest: iniBoolean,
  // Connection
  listen: iniBoolean,
  maxconnections: iniNumber,
  addnode: iniStringArray,
  onlynet: iniStringArray,
  port: iniNumber,
  maxreceivebuffer: iniNumber,
  maxsendbuffer: iniNumber,
  maxuploadtarget: iniNumber,
  // Relay
  minrelaytxfee: iniNumber,
  maxmempool: iniNumber,
  mempoolexpiry: iniNumber,
  maxorphantx: iniNumber,
  datacarrier: iniBoolean,
  datacarriersize: iniNumber,
  blocksizeacceptlimit: iniNumber,
  blockmaxsize: iniNumber,
  // Flowee's own binary API
  apibind: iniString,
  api_max_addresses: iniNumber,
  api_connection_per_ip: iniNumber,
  // Thin blocks
  'use-thinblocks': iniBoolean,
  'min-thin-peers': iniNumber,
  // Keys the package must never leave in the file: the Tor arguments and
  // externalip are passed on the command line, and apilisten is the name
  // apibind had before upstream renamed it. Declaring them undefined is what
  // removes them — whatever is on disk parses to undefined and the next write
  // omits it.
  externalip: z.undefined().optional().catch(undefined),
  proxy: z.undefined().optional().catch(undefined),
  onion: z.undefined().optional().catch(undefined),
  listenonion: z.undefined().optional().catch(undefined),
  proxyrandomize: z.undefined().optional().catch(undefined),
  apilisten: z.undefined().optional().catch(undefined),
})

function stringifyPrimitives(a: unknown): unknown {
  if (a && typeof a === 'object') {
    if (Array.isArray(a)) return a.map(stringifyPrimitives)
    return Object.fromEntries(
      Object.entries(a as Record<string, unknown>)
        .filter(([, v]) => v !== undefined)
        .map(([k, v]) => [k, stringifyPrimitives(v)]),
    )
  } else if (typeof a === 'boolean') {
    return a ? 1 : 0
  }
  return a
}

const relayFeeDecimals = 8
const minRelayFee = 10 ** -relayFeeDecimals
// Flowee multiplies the relay fee for a 1 MB transaction by 10,000 in int64_t.
const maxRelayFee = 9_223.37203685

function formatRelayFee(fee: number | null | undefined): string | undefined {
  if (fee == null || fee > maxRelayFee) return undefined
  const amount = fee.toFixed(relayFeeDecimals)
  return Number(amount) >= minRelayFee ? amount : undefined
}

const { InputSpec, Value, List } = sdk

/**
 * `onion` is deliberately absent: the hub only understands v2 onion addresses,
 * which the Tor network removed in 2021, so restricting peers to it would
 * leave the node with nothing to connect to. See README § Limitations.
 */
const ONLYNET_VALUES = { ipv4: 'IPv4', ipv6: 'IPv6' } as const
type OnlynetKey = keyof typeof ONLYNET_VALUES
const ALL_ONLYNETS = Object.keys(ONLYNET_VALUES) as OnlynetKey[]

export const fullConfigSpec = InputSpec.of({
  raw: Value.hidden(shape),

  // ── Node ───────────────────────────────────────────────────────────────────
  rest: Value.toggle({
    name: i18n('REST API'),
    description: i18n(
      'Serve the read-only HTTP REST API alongside JSON-RPC. It has no authentication, so anyone who can reach the RPC interface can read blockchain data.',
    ),
    default: false,
  }),
  blocksizeacceptlimit: Value.number({
    name: i18n('Block Size Accept Limit'),
    description: i18n(
      'Largest block the node will accept. Blocks above this size are rejected.',
    ),
    required: false,
    default: null,
    min: 1,
    max: 256,
    integer: false,
    units: 'MB',
    placeholder: '32.0',
  }),

  // ── Privacy ────────────────────────────────────────────────────────────────
  torProxyAll: Value.toggle({
    name: i18n('Route Peer Traffic Through Tor'),
    description: i18n(
      "Send every outbound peer connection through Tor's SOCKS proxy, so peers see Tor exit nodes instead of your IP address. Requires the Tor service, and slows down the initial sync considerably.",
    ),
    default: false,
  }),
  torIsolation: Value.toggle({
    name: i18n('Tor Stream Isolation'),
    description: i18n(
      'Give each peer connection its own Tor circuit, so peers cannot correlate your connections with one another.',
    ),
    default: true,
  }),
  advertiseClearnetInbound: Value.toggle({
    name: i18n('Advertise Public Address'),
    description: i18n(
      'Tell peers the public IPv4 and IPv6 addresses StartOS has assigned to the peer interface, so they can connect back to you. Addresses on a network you have excluded below are never advertised.',
    ),
    default: false,
  }),

  // ── Connection ─────────────────────────────────────────────────────────────
  onlynet: Value.multiselect({
    name: i18n('Allowed Networks'),
    description: i18n(
      'Networks the node may connect out over. Leave both selected to allow either.\n- IPv4: connect to peers at IPv4 addresses\n- IPv6: connect to peers at IPv6 addresses',
    ),
    default: ALL_ONLYNETS,
    values: ONLYNET_VALUES,
  }),
  maxconnections: Value.number({
    name: i18n('Maximum Connections'),
    description: null,
    default: 125,
    required: false,
    min: 8,
    max: 1000,
    integer: true,
    placeholder: '125',
  }),
  addnode: Value.list(
    List.text(
      {
        name: i18n('Add Peers'),
        description: i18n(
          'Peers to always stay connected to, as address or address:port.',
        ),
        default: [],
        minLength: null,
        maxLength: null,
      },
      {
        masked: false,
        placeholder: '192.168.1.10:8333',
      },
    ),
  ),
  maxuploadtarget: Value.number({
    name: i18n('Max Upload Target'),
    description: i18n('Cap on outbound traffic per 24 hours. 0 is unlimited.'),
    required: false,
    default: null,
    min: 0,
    max: null,
    integer: true,
    units: 'MB/day',
    placeholder: '0 (unlimited)',
  }),
  maxreceivebuffer: Value.number({
    name: i18n('Max Receive Buffer'),
    description: i18n(
      'Per-connection receive buffer. Larger values let more data be in flight per peer.',
    ),
    required: false,
    default: null,
    min: 1,
    max: 65536,
    integer: true,
    units: 'KB',
    placeholder: '5000',
  }),
  maxsendbuffer: Value.number({
    name: i18n('Max Send Buffer'),
    description: i18n('Per-connection send buffer.'),
    required: false,
    default: null,
    min: 1,
    max: 65536,
    integer: true,
    units: 'KB',
    placeholder: '1000',
  }),

  // ── Relay ──────────────────────────────────────────────────────────────────
  maxmempool: Value.number({
    name: i18n('Max Mempool Size'),
    description: i18n('Memory the mempool may use before it evicts entries.'),
    required: false,
    default: null,
    min: 5,
    max: null,
    integer: true,
    units: 'MB',
    placeholder: '300',
  }),
  minrelaytxfee: Value.number({
    name: i18n('Minimum Relay Fee'),
    description: i18n(
      'Fee rate below which transactions are not relayed. Must be above 0; Flowee refuses to start with 0.',
    ),
    required: false,
    default: null,
    min: minRelayFee,
    max: maxRelayFee,
    integer: false,
    units: 'BCH/kB',
    placeholder: '0.00001',
    step: minRelayFee,
  }),
  mempoolexpiry: Value.number({
    name: i18n('Mempool Expiry'),
    description: i18n(
      'How long an unconfirmed transaction stays in the mempool.',
    ),
    required: false,
    default: null,
    min: 1,
    max: 720,
    integer: true,
    units: 'hours',
    placeholder: '72',
  }),
  maxorphantx: Value.number({
    name: i18n('Max Orphan Transactions'),
    description: i18n(
      'How many transactions whose parents are still missing to hold in memory.',
    ),
    required: false,
    default: null,
    min: 0,
    max: null,
    integer: true,
    units: 'transactions',
    placeholder: '5000',
  }),

  // ── RPC ────────────────────────────────────────────────────────────────────
  rpcthreads: Value.number({
    name: i18n('RPC Threads'),
    description: i18n('Threads available to serve JSON-RPC requests.'),
    required: false,
    default: 4,
    min: 1,
    max: 64,
    integer: true,
    units: 'threads',
    placeholder: '4',
  }),

  // Thin blocks are Flowee's headline feature; the package always enables them.
  'use-thinblocks': Value.hidden(z.boolean().catch(true)),
  'min-thin-peers': Value.hidden(z.number().int().catch(2)),
})

function fileToForm(
  input: z.infer<typeof shape>,
): T.DeepPartial<typeof fullConfigSpec._TYPE> {
  const {
    rest,
    maxconnections,
    addnode,
    onlynet,
    maxmempool,
    minrelaytxfee,
    mempoolexpiry,
    maxorphantx,
    blocksizeacceptlimit,
    rpcthreads,
    maxreceivebuffer,
    maxsendbuffer,
    maxuploadtarget,
  } = input

  // An absent onlynet means "all networks", which the form shows as all boxes
  // checked. A value the form no longer offers (a hand-written onlynet=onion)
  // drops out rather than appearing as a phantom selection.
  const fromConf = (onlynet ?? []).filter((n): n is OnlynetKey =>
    ALL_ONLYNETS.includes(n as OnlynetKey),
  )

  const relayFee = formatRelayFee(minrelaytxfee)

  return {
    raw: input,
    rest,
    maxconnections,
    onlynet: fromConf.length === 0 ? [...ALL_ONLYNETS] : fromConf,
    addnode: addnode?.filter((v): v is string => !!v) ?? [],
    maxuploadtarget,
    maxreceivebuffer,
    maxsendbuffer,
    maxmempool,
    minrelaytxfee: relayFee === undefined ? undefined : Number(relayFee),
    mempoolexpiry,
    maxorphantx,
    blocksizeacceptlimit,
    rpcthreads,
    'use-thinblocks': true,
    'min-thin-peers': 2,
    // torProxyAll / torIsolation / advertiseClearnetInbound live in store.json;
    // the actions that show them overlay their values onto this form.
  }
}

function formToFile(
  input: T.DeepPartial<typeof fullConfigSpec._TYPE>,
): z.infer<typeof shape> {
  const {
    raw,
    rest,
    maxconnections,
    onlynet,
    addnode,
    maxmempool,
    minrelaytxfee,
    mempoolexpiry,
    maxorphantx,
    blocksizeacceptlimit,
    rpcthreads,
    maxreceivebuffer,
    maxsendbuffer,
    maxuploadtarget,
  } = input

  const onlynetList = (onlynet ?? []).filter((n): n is OnlynetKey => !!n)
  const addnodeList = (addnode ?? []).filter((n): n is string => !!n)

  return {
    ...raw,
    rpcuser: undefined,
    rpcpassword: undefined,
    // Owned by the credential actions and only passes through here, but a
    // partial `raw` types its entries as possibly absent.
    rpcauth: raw?.rpcauth?.filter((a): a is string => !!a),
    server: true,
    listen: true,
    rpcbind: '0.0.0.0',
    rpcallowip: '0.0.0.0/0',
    // rpcport, port and the network selection are daemon arguments, so that one
    // datadir can hold several networks. Clear any value carried in raw, which
    // would otherwise win over the argument.
    rpcport: undefined,
    port: undefined,
    apibind: `0.0.0.0:${apiPort}`,
    rest: rest ?? false,
    maxconnections: maxconnections ?? undefined,
    // Writing every network is the same as writing none, and omitting the key
    // is what the hub reads as "no restriction".
    onlynet:
      onlynetList.length > 0 && onlynetList.length < ALL_ONLYNETS.length
        ? onlynetList
        : undefined,
    addnode: addnodeList.length > 0 ? addnodeList : undefined,
    maxuploadtarget: maxuploadtarget ?? undefined,
    maxreceivebuffer: maxreceivebuffer ?? undefined,
    maxsendbuffer: maxsendbuffer ?? undefined,
    maxmempool: maxmempool ?? undefined,
    minrelaytxfee: minrelaytxfee ?? undefined,
    mempoolexpiry: mempoolexpiry ?? undefined,
    maxorphantx: maxorphantx ?? undefined,
    blocksizeacceptlimit: blocksizeacceptlimit ?? undefined,
    rpcthreads: rpcthreads ?? undefined,
    'use-thinblocks': true,
    'min-thin-peers': 2,
  }
}

const iniOptions = { bracketedArray: false }
const bracketedIpv6Peer = /^\[[\da-f:.]+(?:%[\w.-]+)?\](?::\d+)?$/i

function stringifyAddnode(peer: string): string {
  // Flowee does not unquote bracketed IPv6 addresses.
  return bracketedIpv6Peer.exec(peer)?.[0] === peer
    ? `addnode=${peer}\n`
    : stringifyIni({ addnode: peer }, iniOptions)
}

export const floweeConfFile = FileHelper.raw<typeof fullConfigSpec._PARTIAL>(
  { base: sdk.volumes.main, subpath: '/flowee.conf' },
  (input) => {
    const { addnode, minrelaytxfee, ...conf } = formToFile(input)
    const settings = stringifyPrimitives({
      ...conf,
      minrelaytxfee: formatRelayFee(minrelaytxfee),
    }) as Record<string, unknown>
    return (
      (addnode ?? []).map(stringifyAddnode).join('') +
      stringifyIni(settings, iniOptions)
    )
  },
  // The ini library makes a section an object without a prototype, and the SDK
  // never takes two of those for equal. The service would restart whenever
  // something touches the file, as chattr in the nocow step does.
  (source) =>
    fileToForm(shape.parse(structuredClone(parseIni(source, iniOptions)))),
  (input) => fullConfigSpec.partialValidator.parse(input),
)
