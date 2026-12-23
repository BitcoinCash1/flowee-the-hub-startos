import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:23',
  releaseNotes: {
    en_US: `- Fix: after restoring a backup, services that depend on Flowee are no longer told it is synced before it has caught up.
- Fix: letting another service configure Flowee no longer resets your Tor and public address settings.
- Blockchain data and logs that older versions left in an existing backup are removed at the next backup.
- Fix: after Reindex Blockchain, a crash or a stop by Flowee itself no longer makes it start the whole reindex again.
- Fix: a Minimum Relay Fee of 0 or below 0.000001 no longer stops Flowee from starting. For 0, the default fee is used.
- On Chipnet, Blockchain Sync now says that this Flowee version stops at block 332450, because it does not have the rules used there since November 2026. A reindex does not help, and Flowee can fail to start after one.`,
    es_ES: `- Corrección: tras restaurar una copia de seguridad, los servicios que dependen de Flowee ya no lo ven como sincronizado antes de que se haya puesto al día.
- Corrección: permitir que otro servicio configure Flowee ya no restablece sus ajustes de Tor y de dirección pública.
- Los datos de la cadena de bloques y los registros que versiones anteriores dejaron en una copia existente se eliminan en la próxima copia.
- Corrección: tras Reindexar la cadena de bloques, si Flowee falla o se detiene por sí mismo ya no vuelve a empezar toda la reindexación.
- Corrección: una Comisión mínima de retransmisión de 0 o inferior a 0.000001 ya no impide que Flowee se inicie. Con 0 se usa la comisión predeterminada.
- En Chipnet, Sincronización de la cadena indica ahora que esta versión de Flowee se detiene en el bloque 332450, porque no tiene las reglas que se usan allí desde noviembre de 2026. Reindexar no lo soluciona, y es posible que después Flowee no se inicie.`,
    de_DE: `- Korrektur: Nach dem Wiederherstellen eines Backups gilt Flowee für abhängige Dienste nicht mehr als synchronisiert, bevor es aufgeholt hat.
- Korrektur: Wenn ein anderer Dienst Flowee konfiguriert, werden Ihre Einstellungen für Tor und die öffentliche Adresse nicht mehr zurückgesetzt.
- Blockchain-Daten und Protokolle, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.
- Korrektur: Wenn Flowee nach Blockchain neu indizieren abstürzt oder sich selbst beendet, beginnt die gesamte Neuindizierung nicht mehr von vorn.
- Korrektur: Eine Minimale Weiterleitungsgebühr von 0 oder unter 0.000001 verhindert den Start von Flowee nicht mehr. Bei 0 gilt die Standardgebühr.
- Auf Chipnet meldet Blockchain-Synchronisation jetzt, dass diese Flowee-Version bei Block 332450 anhält, weil sie die dort seit November 2026 geltenden Regeln nicht hat. Neu indizieren hilft nicht, und danach kann der Start von Flowee fehlschlagen.`,
    pl_PL: `- Poprawka: po przywróceniu kopii zapasowej usługi zależne od Flowee nie widzą go już jako zsynchronizowanego, zanim nadrobi zaległości.
- Poprawka: konfigurowanie Flowee przez inną usługę nie resetuje już ustawień Tor i adresu publicznego.
- Dane łańcucha bloków i dzienniki pozostawione w istniejącej kopii przez starsze wersje są usuwane przy następnej kopii.
- Poprawka: gdy po użyciu Przeindeksuj łańcuch bloków Flowee ulegnie awarii albo sam się zatrzyma, całe indeksowanie nie zaczyna się już od nowa.
- Poprawka: Minimalna opłata za przekazanie równa 0 lub niższa niż 0.000001 nie uniemożliwia już uruchomienia Flowee. Przy 0 używana jest opłata domyślna.
- W sieci Chipnet Synchronizacja łańcucha bloków informuje teraz, że ta wersja Flowee zatrzymuje się na bloku 332450, ponieważ nie ma reguł używanych tam od listopada 2026 r. Ponowne indeksowanie nie pomaga, a po nim Flowee może się nie uruchomić.`,
    fr_FR: `- Correction : après la restauration d’une sauvegarde, les services qui dépendent de Flowee ne le voient plus comme synchronisé avant qu’il ait rattrapé son retard.
- Correction : laisser un autre service configurer Flowee ne réinitialise plus vos réglages Tor et d’adresse publique.
- Les données de la blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.
- Correction : après Réindexer la chaîne de blocs, si Flowee plante ou s’arrête de lui-même, toute la réindexation ne recommence plus depuis le début.
- Correction : des Frais de relais minimaux de 0 ou inférieurs à 0.000001 n’empêchent plus Flowee de démarrer. Avec 0, les frais par défaut sont utilisés.
- Sur Chipnet, Synchronisation de la chaîne indique désormais que cette version de Flowee s’arrête au bloc 332450, car elle n’a pas les règles utilisées sur ce réseau depuis novembre 2026. Une réindexation n’y change rien, et Flowee peut ensuite ne plus démarrer.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
