import { FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'

/**
 * The Hub's log config. The Hub looks for `logs.conf` in the network
 * directory, the datadir and beside `flowee.conf`; finding none, it parses
 * `flowee.conf` itself as its log config, and as that has no `channel` lines
 * the Hub logs nowhere at all — not even the reason for a fatal abort.
 *
 * Console output lands in the service logs (StartOS adds the timestamps); the
 * file channel is the `hub.log` in the network directory that the Hub's own
 * error messages point at, which it trims on startup once it passes 10 MB.
 * Every section logs warnings and up; section 0 also logs info, because that
 * is where the legacy `LogPrintf` calls go — including the message `AbortNode`
 * writes before it shuts the node down.
 */
export const logsConfFile = FileHelper.string({
  base: sdk.volumes.main,
  subpath: '/logs.conf',
})

export const logsConf = `# Written by the StartOS package on install, update and restore.
channel console
  option timestamp
channel file
  option timestamp date millisecond
0 info
`
