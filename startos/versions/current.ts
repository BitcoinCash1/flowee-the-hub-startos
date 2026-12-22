import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.5.2:20',
  releaseNotes: {
    en_US: `- Numeric values read from flowee.conf are now validated after conversion, so a hand-edited non-numeric value, Infinity or overflow falls back to unset instead of writing NaN back.
- Fix: after restoring a backup, services that depend on Flowee are no longer told it is synced before it has caught up.
- Fix: letting another service configure Flowee no longer resets your Tor and public address settings.
- Blockchain data and logs left in an existing backup by older versions are removed at the next backup.`,
    es_ES: `- Los valores numéricos leídos de flowee.conf ahora se validan tras la conversión, por lo que un valor no numérico editado a mano, Infinity o un desbordamiento vuelve a quedar sin definir en lugar de escribir NaN.
- Corrección: tras restaurar una copia de seguridad, los servicios que dependen de Flowee ya no lo ven como sincronizado antes de que se haya puesto al día.
- Corrección: permitir que otro servicio configure Flowee ya no restablece sus ajustes de Tor y de dirección pública.
- Los datos de blockchain y registros que versiones anteriores dejaron en una copia de seguridad existente se eliminan en la próxima copia.`,
    de_DE: `- Aus flowee.conf gelesene Zahlenwerte werden nach der Umwandlung geprüft, sodass ein von Hand eingetragener nicht-numerischer Wert, Infinity oder ein Überlauf verworfen wird, statt NaN zurückzuschreiben.
- Korrektur: Nach dem Wiederherstellen eines Backups gilt Flowee für abhängige Dienste nicht mehr als synchronisiert, bevor es aufgeholt hat.
- Korrektur: Wenn ein anderer Dienst Flowee konfiguriert, werden Ihre Einstellungen für Tor und die öffentliche Adresse nicht mehr zurückgesetzt.
- Blockchain-Daten und Logs, die ältere Versionen in einem bestehenden Backup hinterlassen haben, werden beim nächsten Backup entfernt.`,
    pl_PL: `- Wartości liczbowe odczytane z flowee.conf są teraz sprawdzane po konwersji, dzięki czemu ręcznie wpisana wartość nieliczbowa, Infinity lub przepełnienie jest pomijane zamiast zapisywać NaN.
- Poprawka: po przywróceniu kopii zapasowej usługi zależne od Flowee nie widzą go już jako zsynchronizowanego, zanim nadrobi zaległości.
- Poprawka: konfigurowanie Flowee przez inną usługę nie resetuje już ustawień Tor i adresu publicznego.
- Dane blockchaina i logi pozostawione w istniejącej kopii zapasowej przez starsze wersje są usuwane przy następnej kopii.`,
    fr_FR: `- Les valeurs numériques lues dans flowee.conf sont désormais validées après conversion, afin qu’une valeur non numérique modifiée à la main, Infinity ou un dépassement ne soit plus réécrit comme NaN.
- Correction : après la restauration d’une sauvegarde, les services qui dépendent de Flowee ne le voient plus comme synchronisé avant qu’il ait rattrapé son retard.
- Correction : laisser un autre service configurer Flowee ne réinitialise plus vos réglages Tor et d’adresse publique.
- Les données de blockchain et les journaux laissés dans une sauvegarde existante par d’anciennes versions sont supprimés à la prochaine sauvegarde.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
