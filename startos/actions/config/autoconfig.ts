import { floweeConfFile, fullConfigSpec } from '../../fileModels/flowee.conf'
import { storeJson } from '../../fileModels/store.json'
import { i18n } from '../../i18n'
import { sdk } from '../../sdk'

export const autoconfig = sdk.Action.withInput(
  'autoconfig',

  async () => ({
    name: i18n('Auto-Configure'),
    description: i18n(
      'Automatically configure flowee.conf for the needs of another service',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'hidden',
  }),

  async ({ prefill }) => {
    if (!prefill) return fullConfigSpec

    return fullConfigSpec
      .filterFromPartial(prefill as typeof fullConfigSpec._PARTIAL)
      .disableFromPartial(
        prefill as typeof fullConfigSpec._PARTIAL,
        i18n('These fields were provided by a task and cannot be edited'),
      )
  },

  async () => ({
    ...(await floweeConfFile.read().once()),
    ...(await storeJson.read().once()),
  }),

  async ({ effects, input }) => {
    const { torProxyAll, torIsolation, advertiseClearnetInbound, ...conf } =
      input
    await floweeConfFile.merge(effects, conf)

    // A task prefill filters the form to the fields it provides, so the
    // privacy switches it did not include are absent from input. Merging
    // undefined values would reset them to the schema defaults.
    const storePatch: {
      torProxyAll?: boolean
      torIsolation?: boolean
      advertiseClearnetInbound?: boolean
    } = {}
    if ('torProxyAll' in input) storePatch.torProxyAll = torProxyAll
    if ('torIsolation' in input) storePatch.torIsolation = torIsolation
    if ('advertiseClearnetInbound' in input) {
      storePatch.advertiseClearnetInbound = advertiseClearnetInbound
    }
    if (Object.keys(storePatch).length > 0) {
      await storeJson.merge(effects, storePatch)
    }
  },
)
