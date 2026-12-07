import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:20',
  releaseNotes: {
    en_US: `- The Hub writes its log again: warnings and errors appear in the service logs and in hub.log, so a node that stops can be diagnosed. Before, the Hub logged nothing at all.
- Services that use this node, such as Fulcrum BCH, BCH Explorer and the BCH mining pools, can now connect to it without access to its blockchain data, configuration or local RPC cookie, once they are updated too.
- Internal updates (start-sdk 4.1).`,
    es_ES: `- El Hub vuelve a escribir su registro: las advertencias y los errores aparecen en los registros del servicio y en hub.log, de modo que se puede diagnosticar un nodo que se detiene. Antes, el Hub no registraba nada.
- Los servicios que usan este nodo, como Fulcrum BCH, BCH Explorer y los pools de minería de BCH, ahora pueden conectarse a él sin acceso a sus datos de blockchain, su configuración ni su cookie RPC local, una vez que también se actualicen.
- Actualizaciones internas (start-sdk 4.1).`,
    de_DE: `- Der Hub schreibt wieder sein Protokoll: Warnungen und Fehler erscheinen in den Dienstprotokollen und in hub.log, sodass sich ein Knoten, der stehen bleibt, diagnostizieren lässt. Zuvor protokollierte der Hub überhaupt nichts.
- Dienste, die diesen Knoten nutzen, etwa Fulcrum BCH, BCH Explorer und die BCH-Mining-Pools, können sich jetzt ohne Zugriff auf seine Blockchain-Daten, seine Konfiguration oder sein lokales RPC-Cookie mit ihm verbinden, sobald sie ebenfalls aktualisiert sind.
- Interne Aktualisierungen (start-sdk 4.1).`,
    pl_PL: `- Hub znów zapisuje swój dziennik: ostrzeżenia i błędy pojawiają się w dziennikach usługi oraz w hub.log, dzięki czemu można zdiagnozować węzeł, który się zatrzymał. Wcześniej Hub nie zapisywał niczego.
- Usługi korzystające z tego węzła, takie jak Fulcrum BCH, BCH Explorer i pule wydobywcze BCH, mogą teraz łączyć się z nim bez dostępu do jego danych blockchaina, konfiguracji i lokalnego pliku cookie RPC, gdy również zostaną zaktualizowane.
- Aktualizacje wewnętrzne (start-sdk 4.1).`,
    fr_FR: `- Le Hub écrit de nouveau son journal : les avertissements et les erreurs apparaissent dans les journaux du service et dans hub.log, ce qui permet de diagnostiquer un nœud qui s’arrête. Auparavant, le Hub ne journalisait rien.
- Les services qui utilisent ce nœud, comme Fulcrum BCH, BCH Explorer et les pools de minage BCH, peuvent désormais s’y connecter sans accès à ses données de blockchain, à sa configuration ni à son cookie RPC local, une fois mis à jour eux aussi.
- Mises à jour internes (start-sdk 4.1).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
