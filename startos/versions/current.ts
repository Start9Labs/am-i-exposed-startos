import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.46.1:0',
  releaseNotes: {
    en_US: `Updated Am I Exposed? to 0.46.1.

- New: the Payjoin review shows the highest fee the payment can reach, with a "What is Payjoin?" explainer
- Fix: the USB signing result scrolls into view, and the device controls return after a manual check
- Fix: no more "path m" warning when reading a Trezor's master fingerprint
- Fix: 4K is no longer offered by the QR scanner
- The watch-only wallet is now named throughout the interface, FAQ and glossary

[Full release notes](https://github.com/Copexit/am-i-exposed/blob/v0.46.1/CHANGELOG.md)`,
    es_ES: `Actualizado Am I Exposed? a 0.46.1.

- Nuevo: la revisión de Payjoin muestra la comisión máxima que puede alcanzar el pago, con una explicación "¿Qué es Payjoin?"
- Corrección: el resultado de la firma por USB se desplaza a la vista y los controles del dispositivo vuelven tras una comprobación manual
- Corrección: ya no aparece el aviso "path m" al leer la huella maestra de un Trezor
- Corrección: el escáner QR ya no ofrece 4K
- La billetera de solo lectura ahora se nombra en toda la interfaz, las preguntas frecuentes y el glosario

[Notas completas](https://github.com/Copexit/am-i-exposed/blob/v0.46.1/CHANGELOG.md)`,
    de_DE: `Am I Exposed? auf 0.46.1 aktualisiert.

- Neu: Die Payjoin-Übersicht zeigt die höchste mögliche Gebühr der Zahlung, mit einer Erklärung „Was ist Payjoin?“
- Behoben: Das USB-Signaturergebnis wird in den sichtbaren Bereich gescrollt, und die Gerätesteuerung erscheint nach einer manuellen Prüfung wieder
- Behoben: Keine „path m“-Warnung mehr beim Lesen des Master-Fingerprints eines Trezor
- Behoben: Der QR-Scanner bietet kein 4K mehr an
- Die Watch-only-Wallet wird nun in der gesamten Oberfläche, den FAQ und im Glossar benannt

[Vollständige Versionshinweise](https://github.com/Copexit/am-i-exposed/blob/v0.46.1/CHANGELOG.md)`,
    pl_PL: `Zaktualizowano Am I Exposed? do 0.46.1.

- Nowość: podgląd Payjoin pokazuje najwyższą opłatę, jaką może osiągnąć płatność, wraz z wyjaśnieniem „Czym jest Payjoin?”
- Poprawka: wynik podpisu przez USB przewija się do widoku, a kontrolki urządzenia wracają po ręcznym sprawdzeniu
- Poprawka: brak ostrzeżenia „path m” przy odczycie odcisku głównego klucza Trezora
- Poprawka: skaner QR nie oferuje już 4K
- Portfel tylko do odczytu jest teraz nazwany w całym interfejsie, FAQ i słowniczku

[Pełne informacje o wydaniu](https://github.com/Copexit/am-i-exposed/blob/v0.46.1/CHANGELOG.md)`,
    fr_FR: `Mise à jour d’Am I Exposed? vers 0.46.1.

- Nouveau : l’écran de vérification Payjoin indique les frais maximum que le paiement peut atteindre, avec une explication « Qu’est-ce que Payjoin ? »
- Correction : le résultat de la signature USB défile dans la vue, et les commandes de l’appareil réapparaissent après une vérification manuelle
- Correction : plus d’avertissement « path m » lors de la lecture de l’empreinte maîtresse d’un Trezor
- Correction : le scanner QR ne propose plus la 4K
- Le portefeuille en lecture seule est désormais nommé dans toute l’interface, la FAQ et le glossaire

[Notes de version complètes](https://github.com/Copexit/am-i-exposed/blob/v0.46.1/CHANGELOG.md)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
