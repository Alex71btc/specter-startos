import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.4.0:0',
  releaseNotes: {
    en_US:
      'Update Specter Desktop to v2.4.0. Strengthens password hashing, protects sensitive logs, hardens PSBT handling and data permissions, and improves transaction handling. BIP39 recovery now normalizes Unicode; older non-ASCII passphrases may require the legacy option. Create a full backup before upgrading. [Full release notes](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.4.0).',
    es_ES:
      'Actualización de Specter Desktop a v2.4.0. Refuerza los hashes de contraseñas, protege los registros sensibles, mejora la seguridad de las PSBT y los permisos de archivos, y corrige problemas con transacciones. La recuperación BIP39 ahora normaliza Unicode; las contraseñas antiguas con caracteres no ASCII pueden requerir el modo heredado. Crea una copia de seguridad completa antes de actualizar. [Notas de la versión completas](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.4.0).',
    de_DE:
      'Update von Specter Desktop auf v2.4.0. Verstärkt Passwort-Hashes, schützt sensible Protokolldaten, verbessert die Sicherheit bei PSBTs und Dateiberechtigungen sowie die Transaktionsverarbeitung. Die BIP39-Wiederherstellung normalisiert jetzt Unicode; ältere Passphrasen mit Nicht-ASCII-Zeichen können die Legacy-Option erfordern. Erstelle vor dem Update ein vollständiges Backup. [Vollständige Versionshinweise](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.4.0).',
    pl_PL:
      'Aktualizacja Specter Desktop do v2.4.0. Wzmacnia haszowanie haseł, chroni poufne dane w logach, zwiększa bezpieczeństwo PSBT i uprawnień plików oraz poprawia obsługę transakcji. Odzyskiwanie BIP39 normalizuje teraz Unicode; starsze hasła z znakami spoza ASCII mogą wymagać trybu zgodności. Przed aktualizacją wykonaj pełną kopię zapasową. [Pełne informacje o wydaniu](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.4.0).',
    fr_FR:
      'Mise à jour de Specter Desktop vers la version 2.4.0. Renforce le hachage des mots de passe, protège les données sensibles des journaux, sécurise davantage les PSBT et les permissions des fichiers, et améliore le traitement des transactions. La récupération BIP39 normalise désormais Unicode ; les anciennes phrases secrètes contenant des caractères non ASCII peuvent nécessiter le mode hérité. Effectuez une sauvegarde complète avant la mise à jour. [Notes de version complètes](https://github.com/cryptoadvance/specter-desktop/releases/tag/v2.4.0).',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
