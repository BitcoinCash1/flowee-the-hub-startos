import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('main')
    .setOptions({
      // Everything here is re-derived from the network or from the block files,
      // and together it is the entire multi-gigabyte bulk of the volume. The
      // patterns are unanchored so they also match a test network's subdirectory.
      exclude: [
        'blocks/',
        'unspent/',
        'txindex/',
        'peers.dat',
        'banlist.dat',
        'hub.log',
        '.lock',
        '.cookie',
        'floweethehub.pid',
      ],
    })
    // store.json comes back without the chain it describes, and init publishes
    // fullySynced to dependents before the node has synced again.
    .setPostRestore(async (effects) => {
      await storeJson.merge(effects, { fullySynced: false, reindex: false })
    }),
)
