import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.47.0:0',
  releaseNotes: {
    en_US: `Updated Am I Exposed? to 0.47.0.

- New: a Wallets tab beside Scan, Graph and Observatory, listing your saved watch-only wallets
- New: a guided "Connect a wallet" flow from an export file or animated QR code, with a check of the wallet and a summary of where its lookups go
- New: saved wallets are encrypted under a password by default, and the xpub never appears in the address bar, history or shared links
- New: a Receive screen showing the next unused address, its QR code, an optional amount and a local label
- New (experimental): Payjoin receiving from the Receive screen; try it on testnet4 or signet first
- The address reuse check now gives a plain "All good" answer for an address with no history

[Full release notes](https://github.com/Copexit/am-i-exposed/blob/v0.47.0/CHANGELOG.md)`,
    es_ES: `Actualizado Am I Exposed? a 0.47.0.

- Nuevo: una pestaña Billeteras junto a Escanear, Grafo y Observatorio, con tus billeteras de solo lectura guardadas
- Nuevo: un asistente "Conectar una billetera" desde un archivo de exportación o un código QR animado, con una comprobación de la billetera y un resumen de adónde van sus consultas
- Nuevo: las billeteras guardadas se cifran con una contraseña por defecto, y la xpub nunca aparece en la barra de direcciones, el historial ni los enlaces compartidos
- Nuevo: una pantalla Recibir con la siguiente dirección sin usar, su código QR, un importe opcional y una etiqueta local
- Nuevo (experimental): recepción con Payjoin desde la pantalla Recibir; pruébala primero en testnet4 o signet
- La comprobación de reutilización de direcciones ahora responde con un sencillo "Todo bien" para una dirección sin historial

[Notas completas](https://github.com/Copexit/am-i-exposed/blob/v0.47.0/CHANGELOG.md)`,
    de_DE: `Am I Exposed? auf 0.47.0 aktualisiert.

- Neu: ein Wallets-Tab neben Scan, Graph und Observatory, der deine gespeicherten Watch-only-Wallets auflistet
- Neu: ein geführter Ablauf „Wallet verbinden“ per Exportdatei oder animiertem QR-Code, mit einer Prüfung der Wallet und einer Übersicht, wohin ihre Abfragen gehen
- Neu: Gespeicherte Wallets werden standardmäßig mit einem Passwort verschlüsselt, und der xpub erscheint nie in der Adressleiste, im Verlauf oder in geteilten Links
- Neu: ein Empfangen-Bildschirm mit der nächsten unbenutzten Adresse, ihrem QR-Code, einem optionalen Betrag und einem lokalen Label
- Neu (experimentell): Payjoin-Empfang über den Empfangen-Bildschirm; zuerst auf testnet4 oder signet ausprobieren
- Die Prüfung auf Adresswiederverwendung antwortet bei einer Adresse ohne Verlauf nun mit einem einfachen „Alles gut“

[Vollständige Versionshinweise](https://github.com/Copexit/am-i-exposed/blob/v0.47.0/CHANGELOG.md)`,
    pl_PL: `Zaktualizowano Am I Exposed? do 0.47.0.

- Nowość: karta Portfele obok Skanuj, Graf i Obserwatorium, z listą zapisanych portfeli tylko do odczytu
- Nowość: kreator „Połącz portfel” z pliku eksportu lub animowanego kodu QR, ze sprawdzeniem portfela i podsumowaniem, dokąd trafiają jego zapytania
- Nowość: zapisane portfele są domyślnie szyfrowane hasłem, a xpub nigdy nie pojawia się w pasku adresu, historii ani udostępnianych linkach
- Nowość: ekran Odbierz z kolejnym nieużywanym adresem, jego kodem QR, opcjonalną kwotą i lokalną etykietą
- Nowość (eksperymentalna): odbieranie Payjoin z ekranu Odbierz; najpierw wypróbuj na testnet4 lub signet
- Sprawdzanie ponownego użycia adresu odpowiada teraz prostym „Wszystko w porządku” dla adresu bez historii

[Pełne informacje o wydaniu](https://github.com/Copexit/am-i-exposed/blob/v0.47.0/CHANGELOG.md)`,
    fr_FR: `Mise à jour d’Am I Exposed? vers 0.47.0.

- Nouveau : un onglet Portefeuilles à côté de Scan, Graphe et Observatoire, qui liste vos portefeuilles en lecture seule enregistrés
- Nouveau : un parcours guidé « Connecter un portefeuille » depuis un fichier d’export ou un QR code animé, avec une vérification du portefeuille et un récapitulatif de la destination de ses requêtes
- Nouveau : les portefeuilles enregistrés sont chiffrés par un mot de passe par défaut, et la xpub n’apparaît jamais dans la barre d’adresse, l’historique ou les liens partagés
- Nouveau : un écran Recevoir affichant la prochaine adresse inutilisée, son QR code, un montant facultatif et une étiquette locale
- Nouveau (expérimental) : réception Payjoin depuis l’écran Recevoir ; essayez-la d’abord sur testnet4 ou signet
- La vérification de réutilisation d’adresse répond désormais simplement « Tout va bien » pour une adresse sans historique

[Notes de version complètes](https://github.com/Copexit/am-i-exposed/blob/v0.47.0/CHANGELOG.md)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
