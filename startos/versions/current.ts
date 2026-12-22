import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.5.2:21',
  releaseNotes: {
    en_US: `- Fix: after restoring a backup, services that depend on Flowee are no longer told it is synced before it has caught up.
- Fix: letting another service configure Flowee no longer resets your Tor and public address settings.
- Blockchain data and logs left in an existing backup by older versions are removed at the next backup.`,
    es_ES: `- Corrección: tras restaurar una copia de seguridad, los servicios que dependen de Flowee ya no lo ven como sincronizado antes de que se haya puesto al día.
- Corrección: permitir que otro servicio configure Flowee ya no restablece sus ajustes de Tor y de dirección pública.
- Los datos de blockchain y registros que versiones anteriores dejaron en una copia de seguridad existente se eliminan en la próxima copia.`,
    de_DE: `- Korrektur: Nach dem Wiederherstellen eines Backups gilt Flowee für abhängige Dienste nicht mehr als synchronisiert, bevor es aufgeholt hat.
- Korrektur: Wenn ein anderer Dienst Flowee konfiguriert, werden Ihre Einstellungen für Tor und die öffentliche Adresse nicht mehr zurückgesetzt.
- Blockchain-Daten und Logs, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.`,
    pl_PL: `- Poprawka: po przywróceniu kopii zapasowej usługi zależne od Flowee nie widzą go już jako zsynchronizowanego, zanim nadrobi zaległości.
- Poprawka: konfigurowanie Flowee przez inną usługę nie resetuje już ustawień Tor i adresu publicznego.
- Dane blockchaina i logi pozostawione w istniejącej kopii zapasowej przez starsze wersje są usuwane przy następnej kopii.`,
    fr_FR: `- Correction : après la restauration d’une sauvegarde, les services qui dépendent de Flowee ne le voient plus comme synchronisé avant qu’il ait rattrapé son retard.
- Correction : laisser un autre service configurer Flowee ne réinitialise plus vos réglages Tor et d’adresse publique.
- Les données de blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
