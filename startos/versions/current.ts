import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

/**
 * Whether users may downgrade from this release to an earlier one. Set it per
 * release: `true` only when earlier versions can still read the data this one
 * leaves behind, `false` when this release is one-way.
 */
const ALLOW_DOWNGRADE = false

export const current = VersionInfo.of({
  version: '2026.5.2:25',
  releaseNotes: {
    en_US: `- Fix: a crash a few seconds after Flowee has come up during Reindex Blockchain no longer starts the whole reindex over. A Reindex Blockchain started while an earlier one is being checked is no longer lost.
- Fix: an entry under Add Peers no longer reaches Flowee twice, so a peer you remove over RPC stays removed until the next start.
- Minimum Relay Fee now takes at most 9223.37203685 BCH/kB. Flowee did not start with a much higher fee, and its fee check could overflow above this limit. A higher saved fee becomes the default.`,
    es_ES: `- Corrección: si Flowee falla pocos segundos después de arrancar durante Reindexar la cadena de bloques, ya no vuelve a empezar toda la reindexación. Tampoco se pierde ya un Reindexar la cadena de bloques iniciado mientras se comprueba uno anterior.
- Corrección: una entrada en Añadir pares ya no llega dos veces a Flowee, por lo que un par que quite por RPC sigue quitado hasta el siguiente arranque.
- Comisión mínima de retransmisión admite ahora como máximo 9223.37203685 BCH/kB. Flowee no arrancaba con una comisión mucho más alta, y por encima de este límite su comprobación de comisiones podía desbordarse. Una comisión guardada más alta pasa al valor predeterminado.`,
    de_DE: `- Korrektur: Stürzt Flowee während Blockchain neu indizieren wenige Sekunden nach dem Hochfahren ab, beginnt die Neuindizierung nicht mehr ganz von vorn. Ein Blockchain neu indizieren, das während der Prüfung eines früheren gestartet wird, geht nicht mehr verloren.
- Korrektur: Ein Eintrag unter Peers hinzufügen kommt nicht mehr doppelt bei Flowee an. Ein Peer, den Sie über RPC entfernen, bleibt damit bis zum nächsten Start entfernt.
- Minimale Weiterleitungsgebühr nimmt jetzt höchstens 9223.37203685 BCH/kB an. Mit einer viel höheren Gebühr startete Flowee nicht, und oberhalb dieser Grenze konnte seine Gebührenprüfung überlaufen. Eine höhere gespeicherte Gebühr wird zum Standardwert.`,
    pl_PL: `- Poprawka: awaria Flowee kilka sekund po uruchomieniu w trakcie Przeindeksuj łańcuch bloków nie rozpoczyna już całego indeksowania od nowa. Przeindeksuj łańcuch bloków uruchomione podczas sprawdzania poprzedniego nie jest już tracone.
- Poprawka: wpis w Dodaj peerów nie trafia już do Flowee dwa razy, więc peer usunięty przez RPC pozostaje usunięty do następnego uruchomienia.
- Minimalna opłata za przekazanie przyjmuje teraz najwyżej 9223.37203685 BCH/kB. Przy znacznie wyższej opłacie Flowee się nie uruchamiało, a powyżej tej granicy jego kontrola opłat mogła się przepełnić. Wyższa zapisana opłata zmienia się na wartość domyślną.`,
    fr_FR: `- Correction : un plantage quelques secondes après le démarrage de Flowee pendant Réindexer la chaîne de blocs ne fait plus recommencer toute la réindexation. Un Réindexer la chaîne de blocs lancé pendant la vérification du précédent n’est plus perdu.
- Correction : une entrée dans Ajouter des pairs n’arrive plus deux fois à Flowee ; un pair retiré par RPC reste donc retiré jusqu’au prochain démarrage.
- Frais de relais minimaux accepte désormais au plus 9223.37203685 BCH/kB. Flowee ne démarrait pas avec des frais beaucoup plus élevés, et au-delà de cette limite son contrôle des frais pouvait déborder. Des frais enregistrés plus élevés prennent la valeur par défaut.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: ALLOW_DOWNGRADE ? async () => {} : IMPOSSIBLE,
  },
})
