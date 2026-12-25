import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.5.2:21',
  releaseNotes: {
    en_US: `- Fix: after Reindex Blockchain, a crash or a stop by Flowee itself no longer makes it start the whole reindex again.
- Fix: a Minimum Relay Fee of 0, below 0.000001 or with more than 8 decimals no longer stops Flowee from starting. For 0, the default fee is used.
- On Chipnet, Blockchain Sync now says that this Flowee version stops at block 332450, because it does not have the rules used there since November 2026. A reindex does not help, and Flowee can fail to start after one. Mining pools that use this Flowee now warn that it is not synced.
- Fix: with Advertise Public Address on, a public IPv6 address no longer stops Flowee from starting. IPv6 peers under Add Peers now work too.
- Fix: a section line such as [main] in flowee.conf no longer makes Flowee restart again and again. Flowee does not know sections: it still refuses to start while a setting stands below such a line, and its log names that setting.`,
    es_ES: `- Corrección: tras Reindexar la cadena de bloques, si Flowee falla o se detiene por sí mismo ya no vuelve a empezar toda la reindexación.
- Corrección: una Comisión mínima de retransmisión de 0, inferior a 0.000001 o con más de 8 decimales ya no impide que Flowee se inicie. Con 0 se usa la comisión predeterminada.
- En Chipnet, Sincronización de la cadena indica ahora que esta versión de Flowee se detiene en el bloque 332450, porque no tiene las reglas que se usan allí desde noviembre de 2026. Reindexar no lo soluciona, y es posible que después Flowee no se inicie. Los pools de minería que usan este Flowee avisan ahora de que no está sincronizado.
- Corrección: con Anunciar dirección pública activado, una dirección IPv6 pública ya no impide que Flowee se inicie. Los pares IPv6 en Añadir pares ahora también funcionan.
- Corrección: una línea de sección como [main] en flowee.conf ya no hace que Flowee se reinicie una y otra vez. Flowee no conoce secciones: sigue sin iniciarse mientras haya un ajuste debajo de esa línea, y su registro indica cuál es.`,
    de_DE: `- Korrektur: Wenn Flowee nach Blockchain neu indizieren abstürzt oder sich selbst beendet, beginnt die gesamte Neuindizierung nicht mehr von vorn.
- Korrektur: Eine Minimale Weiterleitungsgebühr von 0, unter 0.000001 oder mit mehr als 8 Nachkommastellen verhindert den Start von Flowee nicht mehr. Bei 0 gilt die Standardgebühr.
- Auf Chipnet meldet Blockchain-Synchronisation jetzt, dass diese Flowee-Version bei Block 332450 anhält, weil sie die dort seit November 2026 geltenden Regeln nicht hat. Neu indizieren hilft nicht, und danach kann der Start von Flowee fehlschlagen. Mining-Pools, die dieses Flowee nutzen, warnen jetzt, dass es nicht synchronisiert ist.
- Korrektur: Wenn Öffentliche Adresse bekanntgeben eingeschaltet ist, verhindert eine öffentliche IPv6-Adresse den Start von Flowee nicht mehr. IPv6-Peers unter Peers hinzufügen funktionieren jetzt auch.
- Korrektur: Eine Abschnittszeile wie [main] in flowee.conf lässt Flowee nicht mehr immer wieder neu starten. Flowee kennt keine Abschnitte: Steht unter einer solchen Zeile eine Einstellung, startet es weiterhin nicht, und sein Protokoll nennt diese Einstellung.`,
    pl_PL: `- Poprawka: gdy po użyciu Przeindeksuj łańcuch bloków Flowee ulegnie awarii albo sam się zatrzyma, całe indeksowanie nie zaczyna się już od nowa.
- Poprawka: Minimalna opłata za przekazanie równa 0, niższa niż 0.000001 lub mająca więcej niż 8 miejsc po przecinku nie uniemożliwia już uruchomienia Flowee. Przy 0 używana jest opłata domyślna.
- W sieci Chipnet Synchronizacja łańcucha bloków informuje teraz, że ta wersja Flowee zatrzymuje się na bloku 332450, ponieważ nie ma reguł używanych tam od listopada 2026 r. Ponowne indeksowanie nie pomaga, a po nim Flowee może się nie uruchomić. Pule wydobywcze korzystające z tego Flowee ostrzegają teraz, że nie jest zsynchronizowany.
- Poprawka: gdy włączono Ogłaszaj adres publiczny, publiczny adres IPv6 nie uniemożliwia już uruchomienia Flowee. Peery IPv6 w Dodaj peerów też już działają.
- Poprawka: wiersz sekcji, taki jak [main], w flowee.conf nie powoduje już, że Flowee raz po raz uruchamia się od nowa. Flowee nie zna sekcji: nadal się nie uruchomi, dopóki pod takim wierszem znajduje się jakieś ustawienie, a jego dziennik podaje, które to ustawienie.`,
    fr_FR: `- Correction : après Réindexer la chaîne de blocs, si Flowee plante ou s’arrête de lui-même, toute la réindexation ne recommence plus depuis le début.
- Correction : des Frais de relais minimaux de 0, inférieurs à 0.000001 ou avec plus de 8 décimales n’empêchent plus Flowee de démarrer. Avec 0, les frais par défaut sont utilisés.
- Sur Chipnet, Synchronisation de la chaîne indique désormais que cette version de Flowee s’arrête au bloc 332450, car elle n’a pas les règles utilisées sur ce réseau depuis novembre 2026. Une réindexation n’y change rien, et Flowee peut ensuite ne plus démarrer. Les pools de minage qui utilisent ce Flowee avertissent désormais qu’il n’est pas synchronisé.
- Correction : avec Annoncer une adresse publique activé, une adresse IPv6 publique n’empêche plus Flowee de démarrer. Les pairs IPv6 dans Ajouter des pairs fonctionnent désormais aussi.
- Correction : une ligne de section comme [main] dans flowee.conf ne fait plus redémarrer Flowee sans cesse. Flowee ne connaît pas les sections : il refuse toujours de démarrer tant qu’un réglage se trouve sous une telle ligne, et son journal indique lequel.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
