import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.5.2:20',
  releaseNotes: {
    en_US: `- Numeric values read from flowee.conf are now validated after conversion, so a hand-edited non-numeric value, Infinity or overflow falls back to unset instead of writing NaN back.`,
    es_ES: `- Los valores numéricos leídos de flowee.conf ahora se validan tras la conversión, por lo que un valor no numérico editado a mano, Infinity o un desbordamiento vuelve a quedar sin definir en lugar de escribir NaN.`,
    de_DE: `- Aus flowee.conf gelesene Zahlenwerte werden nach der Umwandlung geprüft, sodass ein von Hand eingetragener nicht-numerischer Wert, Infinity oder ein Überlauf verworfen wird, statt NaN zurückzuschreiben.`,
    pl_PL: `- Wartości liczbowe odczytane z flowee.conf są teraz sprawdzane po konwersji, dzięki czemu ręcznie wpisana wartość nieliczbowa, Infinity lub przepełnienie jest pomijane zamiast zapisywać NaN.`,
    fr_FR: `- Les valeurs numériques lues dans flowee.conf sont désormais validées après conversion, afin qu’une valeur non numérique modifiée à la main, Infinity ou un dépassement ne soit plus réécrit comme NaN.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
