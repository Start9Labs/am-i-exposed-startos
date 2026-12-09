import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.45.0:0',
  releaseNotes: {
    en_US:
      'Updated Am I Exposed? to 0.45.0. The Coin Selection Advisor can now build transactions for supported single-signature wallets. Review the plan, export a PSBT as an animated QR code, file or copied text, and import the signed PSBT to check it before broadcasting. Full changes: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    es_ES:
      'Am I Exposed? actualizado a 0.45.0. El Asesor de Selección de Monedas ahora puede crear transacciones para monederos compatibles de firma única. Revisa el plan, exporta la PSBT como código QR animado, archivo o texto copiado e importa la PSBT firmada para verificarla antes de difundir la transacción. Cambios completos: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    de_DE:
      'Am I Exposed? auf 0.45.0 aktualisiert. Der Coin-Selection-Berater kann jetzt Transaktionen für unterstützte Einzelsignatur-Wallets erstellen. Prüfen Sie den Vorschlag, exportieren Sie die PSBT als animierten QR-Code, Datei oder kopierten Text und importieren Sie die signierte PSBT zur Prüfung vor dem Senden. Alle Änderungen: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    pl_PL:
      'Zaktualizowano Am I Exposed? do 0.45.0. Doradca wyboru monet może teraz tworzyć transakcje dla obsługiwanych portfeli z jednym podpisem. Przejrzyj plan, wyeksportuj PSBT jako animowany kod QR, plik lub tekst, a następnie zaimportuj podpisany PSBT do sprawdzenia przed rozgłoszeniem transakcji. Pełna lista zmian: https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
    fr_FR:
      'Am I Exposed? mis à jour vers 0.45.0. Le conseiller de sélection des pièces peut désormais créer des transactions pour les portefeuilles à signature unique compatibles. Vérifiez le plan, exportez le PSBT sous forme de QR code animé, de fichier ou de texte à copier, puis importez le PSBT signé pour le vérifier avant de diffuser la transaction. Modifications complètes : https://github.com/Copexit/am-i-exposed/compare/v0.44.0...v0.45.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
