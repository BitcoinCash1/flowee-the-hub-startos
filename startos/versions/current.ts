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
- Requires StartOS 0.4.3 or newer.`,
    es_ES: `- Corrección: tras restaurar una copia de seguridad, los servicios que dependen de Flowee ya no lo ven como sincronizado antes de que se haya puesto al día.
- Corrección: permitir que otro servicio configure Flowee ya no restablece sus ajustes de Tor y de dirección pública.
- Los datos de la cadena de bloques y los registros que versiones anteriores dejaron en una copia existente se eliminan en la próxima copia.
- Requiere StartOS 0.4.3 o posterior.`,
    de_DE: `- Korrektur: Nach dem Wiederherstellen eines Backups gilt Flowee für abhängige Dienste nicht mehr als synchronisiert, bevor es aufgeholt hat.
- Korrektur: Wenn ein anderer Dienst Flowee konfiguriert, werden Ihre Einstellungen für Tor und die öffentliche Adresse nicht mehr zurückgesetzt.
- Blockchain-Daten und Protokolle, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.
- Erfordert StartOS 0.4.3 oder neuer.`,
    pl_PL: `- Poprawka: po przywróceniu kopii zapasowej usługi zależne od Flowee nie widzą go już jako zsynchronizowanego, zanim nadrobi zaległości.
- Poprawka: konfigurowanie Flowee przez inną usługę nie resetuje już ustawień Tor i adresu publicznego.
- Dane łańcucha bloków i dzienniki pozostawione w istniejącej kopii przez starsze wersje są usuwane przy następnej kopii.
- Wymaga StartOS 0.4.3 lub nowszego.`,
    fr_FR: `- Correction : après la restauration d’une sauvegarde, les services qui dépendent de Flowee ne le voient plus comme synchronisé avant qu’il ait rattrapé son retard.
- Correction : laisser un autre service configurer Flowee ne réinitialise plus vos réglages Tor et d’adresse publique.
- Les données de la blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.
- Nécessite StartOS 0.4.3 ou plus récent.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
