import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:26',
  releaseNotes: {
    en_US: `- Fix: a section line such as [main] in flowee.conf no longer makes Flowee restart again and again. Flowee does not know sections: it still refuses to start while a setting stands below such a line, and its log names that setting.`,
    es_ES: `- Corrección: una línea de sección como [main] en flowee.conf ya no hace que Flowee se reinicie una y otra vez. Flowee no conoce secciones: sigue sin iniciarse mientras haya un ajuste debajo de esa línea, y su registro indica cuál es.`,
    de_DE: `- Korrektur: Eine Abschnittszeile wie [main] in flowee.conf lässt Flowee nicht mehr immer wieder neu starten. Flowee kennt keine Abschnitte: Steht unter einer solchen Zeile eine Einstellung, startet es weiterhin nicht, und sein Protokoll nennt diese Einstellung.`,
    pl_PL: `- Poprawka: wiersz sekcji, taki jak [main], w flowee.conf nie powoduje już, że Flowee raz po raz uruchamia się od nowa. Flowee nie zna sekcji: nadal się nie uruchomi, dopóki pod takim wierszem znajduje się jakieś ustawienie, a jego dziennik podaje, które to ustawienie.`,
    fr_FR: `- Correction : une ligne de section comme [main] dans flowee.conf ne fait plus redémarrer Flowee sans cesse. Flowee ne connaît pas les sections : il refuse toujours de démarrer tant qu’un réglage se trouve sous une telle ligne, et son journal indique lequel.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
