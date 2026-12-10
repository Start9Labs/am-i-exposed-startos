import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.46.0:0',
  releaseNotes: {
    en_US:
      'Updated Am I Exposed? to 0.46.0. Adds a Payjoin view that shows a Payjoin transaction from a pasted explorer link both as it really happened and as everyone else sees it, and experimental Payjoin sending (BIP77 v2) from Create transaction in a loaded wallet; try it on testnet4 or signet first. Create transaction now asks for and remembers the master fingerprint, recipient fields accept a scanned address or payment link, the QR scanner gains resolution, camera and zoom controls, and the Coin Selection Advisor pays exact fees, suggests faster and accepts fee rates down to 0.1 sat/vB. Full notes: https://github.com/Copexit/am-i-exposed/releases/tag/v0.46.0',
    es_ES:
      'Am I Exposed? actualizado a 0.46.0. Añade una vista Payjoin que muestra una transacción Payjoin a partir de un enlace de explorador pegado, tal como ocurrió realmente y tal como la ven los demás, y el envío experimental de Payjoin (BIP77 v2) desde Crear transacción en un monedero cargado; pruébalo primero en testnet4 o signet. Crear transacción ahora solicita y recuerda la huella maestra, los campos del destinatario aceptan una dirección o enlace de pago escaneado, el escáner QR añade controles de resolución, cámara y zoom, y el Asesor de Selección de Monedas paga comisiones exactas, sugiere más rápido y acepta tasas desde 0,1 sat/vB. Notas completas: https://github.com/Copexit/am-i-exposed/releases/tag/v0.46.0',
    de_DE:
      'Am I Exposed? auf 0.46.0 aktualisiert. Neu ist eine Payjoin-Ansicht, die eine Payjoin-Transaktion aus einem eingefügten Explorer-Link so zeigt, wie sie tatsächlich ablief und wie alle anderen sie sehen, sowie experimentelles Payjoin-Senden (BIP77 v2) über „Transaktion erstellen“ in einer geladenen Wallet; testen Sie es zuerst auf testnet4 oder signet. „Transaktion erstellen“ fragt jetzt nach dem Master-Fingerprint und merkt ihn sich, Empfängerfelder akzeptieren eine gescannte Adresse oder einen Zahlungslink, der QR-Scanner erhält Auflösungs-, Kamera- und Zoom-Einstellungen, und der Coin-Selection-Berater zahlt exakte Gebühren, schlägt schneller vor und akzeptiert Gebührensätze ab 0,1 sat/vB. Vollständige Hinweise: https://github.com/Copexit/am-i-exposed/releases/tag/v0.46.0',
    pl_PL:
      'Zaktualizowano Am I Exposed? do 0.46.0. Dodano widok Payjoin, który na podstawie wklejonego linku z eksploratora pokazuje transakcję Payjoin tak, jak faktycznie przebiegła, i tak, jak widzą ją inni, oraz eksperymentalne wysyłanie Payjoin (BIP77 v2) z poziomu Utwórz transakcję w załadowanym portfelu; najpierw wypróbuj je na testnet4 lub signet. Utwórz transakcję prosi teraz o odcisk klucza głównego i go zapamiętuje, pola odbiorcy przyjmują zeskanowany adres lub link płatności, skaner QR zyskał ustawienia rozdzielczości, kamery i powiększenia, a Doradca wyboru monet płaci dokładne opłaty, szybciej podpowiada i przyjmuje stawki od 0,1 sat/vB. Pełne informacje: https://github.com/Copexit/am-i-exposed/releases/tag/v0.46.0',
    fr_FR:
      'Am I Exposed? mis à jour vers 0.46.0. Ajoute une vue Payjoin qui affiche une transaction Payjoin à partir d’un lien d’explorateur collé, telle qu’elle s’est réellement déroulée et telle que tout le monde la voit, ainsi que l’envoi Payjoin expérimental (BIP77 v2) depuis Créer une transaction dans un portefeuille chargé ; essayez-le d’abord sur testnet4 ou signet. Créer une transaction demande désormais l’empreinte maîtresse et la mémorise, les champs du destinataire acceptent une adresse ou un lien de paiement scanné, le scanner QR gagne des réglages de résolution, de caméra et de zoom, et le conseiller de sélection des pièces paie des frais exacts, propose plus vite et accepte des taux dès 0,1 sat/vB. Notes complètes : https://github.com/Copexit/am-i-exposed/releases/tag/v0.46.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
