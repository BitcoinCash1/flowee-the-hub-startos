import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:24',
  releaseNotes: {
    en_US: `- Fix: a crash right after you start Reindex Blockchain no longer keeps Flowee from starting.
- Fix: a Minimum Relay Fee with more than 8 decimals no longer stops Flowee from starting.
- Fix: with Advertise Public Address on, a public IPv6 address no longer stops Flowee from starting. IPv6 peers under Add Peers now work too.
- On Chipnet, mining pools that use this Flowee now warn that it is not synced.`,
    es_ES: `- Corrección: si Flowee falla justo después de iniciar Reindexar la cadena de bloques, ya no deja de arrancar.
- Corrección: una Comisión mínima de retransmisión con más de 8 decimales ya no impide que Flowee se inicie.
- Corrección: con Anunciar dirección pública activado, una dirección IPv6 pública ya no impide que Flowee se inicie. Los pares IPv6 en Añadir pares ahora también funcionan.
- En Chipnet, los pools de minería que usan este Flowee avisan ahora de que no está sincronizado.`,
    de_DE: `- Korrektur: Ein Absturz direkt nach dem Start von Blockchain neu indizieren verhindert den Start von Flowee nicht mehr.
- Korrektur: Eine Minimale Weiterleitungsgebühr mit mehr als 8 Nachkommastellen verhindert den Start von Flowee nicht mehr.
- Korrektur: Wenn Öffentliche Adresse bekanntgeben eingeschaltet ist, verhindert eine öffentliche IPv6-Adresse den Start von Flowee nicht mehr. IPv6-Peers unter Peers hinzufügen funktionieren jetzt auch.
- Auf Chipnet warnen Mining-Pools, die dieses Flowee nutzen, jetzt, dass es nicht synchronisiert ist.`,
    pl_PL: `- Poprawka: awaria tuż po uruchomieniu Przeindeksuj łańcuch bloków nie uniemożliwia już uruchomienia Flowee.
- Poprawka: Minimalna opłata za przekazanie mająca więcej niż 8 miejsc po przecinku nie uniemożliwia już uruchomienia Flowee.
- Poprawka: gdy włączono Ogłaszaj adres publiczny, publiczny adres IPv6 nie uniemożliwia już uruchomienia Flowee. Peery IPv6 w Dodaj peerów też już działają.
- W sieci Chipnet pule wydobywcze korzystające z tego Flowee ostrzegają teraz, że nie jest zsynchronizowany.`,
    fr_FR: `- Correction : un plantage juste après le lancement de Réindexer la chaîne de blocs n’empêche plus Flowee de démarrer.
- Correction : des Frais de relais minimaux avec plus de 8 décimales n’empêchent plus Flowee de démarrer.
- Correction : avec Annoncer une adresse publique activé, une adresse IPv6 publique n’empêche plus Flowee de démarrer. Les pairs IPv6 dans Ajouter des pairs fonctionnent désormais aussi.
- Sur Chipnet, les pools de minage qui utilisent ce Flowee avertissent désormais qu’il n’est pas synchronisé.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
