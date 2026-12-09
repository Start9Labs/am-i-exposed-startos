import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.45.0:0',
  releaseNotes: {
    en_US:
      'Updated Am I Exposed? to 0.45.0. The Coin Selection Advisor can now create the transaction it suggests: review it, sign it on any hardware or software wallet by animated QR code, file or copied text, and broadcast the signed copy once it is checked against what you reviewed. Full changes: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    es_ES:
      'Am I Exposed? actualizado a 0.45.0. El Asesor de Selección de Monedas ahora puede crear la transacción que sugiere: revísala, fírmala en cualquier monedero de hardware o software mediante código QR animado, archivo o texto copiado, y difunde la copia firmada una vez comprobada frente a lo que revisaste. Cambios completos: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    de_DE:
      'Am I Exposed? auf 0.45.0 aktualisiert. Der Coin-Selection-Berater kann jetzt die vorgeschlagene Transaktion erstellen: Prüfen Sie sie, signieren Sie sie per animiertem QR-Code, Datei oder kopiertem Text in einer beliebigen Hardware- oder Software-Wallet und senden Sie die signierte Kopie, sobald sie mit dem Geprüften abgeglichen wurde. Alle Änderungen: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    pl_PL:
      'Zaktualizowano Am I Exposed? do 0.45.0. Doradca wyboru monet może teraz utworzyć sugerowaną transakcję: przejrzyj ją, podpisz w dowolnym portfelu sprzętowym lub programowym za pomocą animowanego kodu QR, pliku lub skopiowanego tekstu i rozgłoś podpisaną kopię po sprawdzeniu jej zgodności z tym, co przejrzano. Pełna lista zmian: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    fr_FR:
      'Am I Exposed? mis à jour vers 0.45.0. Le conseiller de sélection des pièces peut désormais créer la transaction qu’il suggère : vérifiez-la, signez-la sur n’importe quel portefeuille matériel ou logiciel par QR code animé, fichier ou texte copié, puis diffusez la copie signée une fois comparée à ce que vous avez vérifié. Modifications complètes : https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
