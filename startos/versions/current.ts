import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.44.0:0',
  releaseNotes: {
    en_US:
      'Updated Am I Exposed? to 0.44.0. The Chainalysis sanctions check now explains that its API is restricted instead of showing a connection error, and the graph, Share and bookmark menus and transaction flow view work better on phones and touch screens. Full changes: https://github.com/Copexit/am-i-exposed/compare/v0.43.3...v0.44.0',
    es_ES:
      'Am I Exposed? actualizado a 0.44.0. La comprobación de sanciones de Chainalysis ahora explica que su API está restringida en lugar de mostrar un error de conexión, y el grafo, los menús de Compartir y marcadores y la vista de flujo de transacciones funcionan mejor en teléfonos y pantallas táctiles. Cambios completos: https://github.com/Copexit/am-i-exposed/compare/v0.43.3...v0.44.0',
    de_DE:
      'Am I Exposed? auf 0.44.0 aktualisiert. Die Chainalysis-Sanktionsprüfung weist jetzt darauf hin, dass ihre API eingeschränkt ist, statt einen Verbindungsfehler anzuzeigen, und der Graph, die Teilen- und Lesezeichenmenüs sowie die Transaktionsflussansicht funktionieren auf Smartphones und Touchscreens besser. Alle Änderungen: https://github.com/Copexit/am-i-exposed/compare/v0.43.3...v0.44.0',
    pl_PL:
      'Zaktualizowano Am I Exposed? do 0.44.0. Sprawdzanie sankcji Chainalysis informuje teraz, że jego API jest ograniczone, zamiast pokazywać błąd połączenia, a graf, menu Udostępnij i zakładek oraz widok przepływu transakcji działają lepiej na telefonach i ekranach dotykowych. Pełna lista zmian: https://github.com/Copexit/am-i-exposed/compare/v0.43.3...v0.44.0',
    fr_FR:
      'Am I Exposed? mis à jour vers 0.44.0. La vérification des sanctions Chainalysis indique désormais que son API est restreinte au lieu d’afficher une erreur de connexion, et le graphe, les menus Partager et favoris ainsi que la vue du flux de transaction fonctionnent mieux sur téléphone et écran tactile. Modifications complètes : https://github.com/Copexit/am-i-exposed/compare/v0.43.3...v0.44.0',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
