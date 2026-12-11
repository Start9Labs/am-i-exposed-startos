import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.46.0:1',
  releaseNotes: {
    en_US: 'Maintenance release with no user-visible changes.',
    es_ES: 'Versión de mantenimiento sin cambios visibles para el usuario.',
    de_DE: 'Wartungsversion ohne für Nutzer sichtbare Änderungen.',
    pl_PL: 'Wydanie konserwacyjne bez zmian widocznych dla użytkownika.',
    fr_FR: 'Version de maintenance sans changement visible pour l’utilisateur.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
