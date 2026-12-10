import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:21',
  releaseNotes: {
    en_US: `- Blockchain Sync now reports a failure when the Hub has validated no new block for 30 minutes while newer headers are known. Before, a Hub that had stopped on a database error showed "Syncing" indefinitely. Check the logs and, if they show a database error, run Reindex Blockchain.`,
    es_ES: `- Sincronización de la cadena ahora informa de un fallo cuando el Hub no ha validado ningún bloque nuevo en 30 minutos aunque conoce cabeceras más recientes. Antes, un Hub detenido por un error de base de datos mostraba "Sincronizando" indefinidamente. Revise los registros y, si muestran un error de base de datos, ejecute Reindexar la cadena de bloques.`,
    de_DE: `- Blockchain-Synchronisation meldet jetzt einen Fehler, wenn der Hub 30 Minuten lang keinen neuen Block validiert hat, obwohl neuere Header bekannt sind. Zuvor zeigte ein Hub, der wegen eines Datenbankfehlers stehen geblieben war, unbegrenzt "Synchronisiere" an. Prüfen Sie die Protokolle und führen Sie bei einem Datenbankfehler Blockchain neu indizieren aus.`,
    pl_PL: `- Synchronizacja łańcucha bloków zgłasza teraz błąd, gdy Hub od 30 minut nie zweryfikował nowego bloku, choć zna nowsze nagłówki. Wcześniej Hub zatrzymany przez błąd bazy danych bez końca pokazywał "Synchronizacja". Sprawdź logi i, jeśli pokazują błąd bazy danych, uruchom Przeindeksuj łańcuch bloków.`,
    fr_FR: `- Synchronisation de la chaîne signale désormais un échec quand le Hub n'a validé aucun nouveau bloc depuis 30 minutes alors que des en-têtes plus récents sont connus. Auparavant, un Hub arrêté par une erreur de base de données affichait "Synchronisation" indéfiniment. Consultez les journaux et, s'ils indiquent une erreur de base de données, lancez Réindexer la chaîne de blocs.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
