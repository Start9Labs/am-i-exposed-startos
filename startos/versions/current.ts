import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.48.0:0',
  releaseNotes: {
    en_US: `Updated Am I Exposed? to 0.48.0.

- New: a Payjoin tab in the Observatory showing weekly Payjoin v2 usage reported by public relays, fetched through Tor
- New: the Observatory opens on an overview with one card and a live number per tab
- New (experimental): move every coin of a single-sig wallet to another of your wallets as separate, time-staggered transactions
- The CoinJoin Observatory is now called the Privacy Observatory, and its tabs scroll sideways on phones

[Full release notes](https://github.com/Copexit/am-i-exposed/blob/v0.48.0/CHANGELOG.md)`,
    es_ES: `Actualizado Am I Exposed? a 0.48.0.

- Nuevo: una pestaña Payjoin en el Observatorio con el uso semanal de Payjoin v2 que informan los relés públicos, obtenido a través de Tor
- Nuevo: el Observatorio se abre con un resumen que muestra una tarjeta y una cifra en vivo por pestaña
- Nuevo (experimental): mover todas las monedas de una billetera single-sig a otra de tus billeteras en transacciones separadas y escalonadas en el tiempo
- El Observatorio CoinJoin ahora se llama Observatorio de Privacidad, y sus pestañas se desplazan lateralmente en el móvil

[Notas completas](https://github.com/Copexit/am-i-exposed/blob/v0.48.0/CHANGELOG.md)`,
    de_DE: `Am I Exposed? auf 0.48.0 aktualisiert.

- Neu: ein Payjoin-Tab im Observatory mit der wöchentlichen Payjoin-v2-Nutzung, die öffentliche Relays melden, abgerufen über Tor
- Neu: Das Observatory öffnet mit einer Übersicht, die pro Tab eine Karte und eine Live-Zahl zeigt
- Neu (experimentell): alle Coins einer Single-Sig-Wallet als einzelne, zeitlich gestaffelte Transaktionen in eine andere deiner Wallets verschieben
- Das CoinJoin Observatory heißt jetzt Privacy Observatory, und seine Tabs lassen sich auf dem Handy seitlich scrollen

[Vollständige Versionshinweise](https://github.com/Copexit/am-i-exposed/blob/v0.48.0/CHANGELOG.md)`,
    pl_PL: `Zaktualizowano Am I Exposed? do 0.48.0.

- Nowość: karta Payjoin w Obserwatorium z tygodniowym użyciem Payjoin v2 zgłaszanym przez publiczne przekaźniki, pobieranym przez Tor
- Nowość: Obserwatorium otwiera się przeglądem z jedną kartą i bieżącą liczbą dla każdej zakładki
- Nowość (eksperymentalna): przeniesienie wszystkich monet portfela single-sig do innego Twojego portfela w osobnych transakcjach rozłożonych w czasie
- Obserwatorium CoinJoin nazywa się teraz Obserwatorium Prywatności, a jego zakładki przewijają się w poziomie na telefonach

[Pełne informacje o wydaniu](https://github.com/Copexit/am-i-exposed/blob/v0.48.0/CHANGELOG.md)`,
    fr_FR: `Mise à jour d’Am I Exposed? vers 0.48.0.

- Nouveau : un onglet Payjoin dans l’Observatoire montrant l’usage hebdomadaire de Payjoin v2 déclaré par des relais publics, récupéré via Tor
- Nouveau : l’Observatoire s’ouvre sur une vue d’ensemble avec une carte et un chiffre en direct par onglet
- Nouveau (expérimental) : déplacer toutes les pièces d’un portefeuille single-sig vers un autre de vos portefeuilles en transactions séparées et échelonnées dans le temps
- L’Observatoire CoinJoin s’appelle désormais Observatoire de la confidentialité, et ses onglets défilent horizontalement sur mobile

[Notes de version complètes](https://github.com/Copexit/am-i-exposed/blob/v0.48.0/CHANGELOG.md)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
