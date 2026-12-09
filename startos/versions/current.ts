import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamReleases =
  '[0.13.0](https://github.com/fedimint/fedimint/releases/tag/v0.13.0) · [0.13.1](https://github.com/fedimint/fedimint/releases/tag/v0.13.1)'

export const current = VersionInfo.of({
  version: '0.13.1:0',
  releaseNotes: {
    en_US: `Updates Fedimint Gateway to 0.13.1, with hardened payment handling and a per-federation switch in the dashboard to turn off Lightning receives. The LDK peer port is forwarded over TCP only.

**Before updating:** Verify that you have the gateway's 12-word recovery phrase and export any federation invite codes. The gateway migrates its database and cannot downgrade to 0.12 or earlier. The recovery phrase cannot restore LDK channel state.

Upstream release notes: ${upstreamReleases}`,
    es_ES: `Actualiza Fedimint Gateway a 0.13.1, con un manejo de pagos reforzado y un interruptor por federación en el panel para desactivar la recepción por Lightning. El puerto de pares de LDK se reenvía solo por TCP.

**Antes de actualizar:** Comprueba que tienes la frase de recuperación de 12 palabras de la pasarela y exporta los códigos de invitación de tus federaciones. La pasarela migra su base de datos y no puede volver a la versión 0.12 ni a una anterior. La frase de recuperación no restaura el estado de los canales LDK.

Notas de la publicación original: ${upstreamReleases}`,
    de_DE: `Aktualisiert Fedimint Gateway auf 0.13.1, mit gehärteter Zahlungsabwicklung und einem Schalter pro Föderation im Dashboard, um Lightning-Empfang abzuschalten. Der LDK-Peer-Port wird nur über TCP weitergeleitet.

**Vor dem Update:** Stelle sicher, dass du die 12 Wörter der Wiederherstellungsphrase des Gateways hast, und exportiere die Einladungscodes deiner Föderationen. Das Gateway migriert seine Datenbank. Eine Rückkehr zu Version 0.12 oder älter ist nicht möglich. Die Wiederherstellungsphrase stellt den Zustand der LDK-Kanäle nicht wieder her.

Versionshinweise von Fedimint: ${upstreamReleases}`,
    pl_PL: `Aktualizuje Fedimint Gateway do 0.13.1, ze wzmocnioną obsługą płatności i przełącznikiem dla każdej federacji w panelu, który wyłącza odbiór przez Lightning. Port peer LDK jest przekierowywany wyłącznie przez TCP.

**Przed aktualizacją:** Upewnij się, że masz 12-wyrazową frazę odzyskiwania bramki, i wyeksportuj kody zaproszeń do swoich federacji. Bramka migruje bazę danych i nie można wrócić do wersji 0.12 ani starszej. Fraza odzyskiwania nie przywraca stanu kanałów LDK.

Informacje o wydaniach Fedimint: ${upstreamReleases}`,
    fr_FR: `Met à jour Fedimint Gateway vers 0.13.1, avec un traitement des paiements renforcé et un interrupteur par fédération dans le tableau de bord pour désactiver la réception Lightning. Le port pair LDK est transféré uniquement en TCP.

**Avant la mise à jour :** Vérifiez que vous avez la phrase de récupération de 12 mots de la passerelle et exportez les codes d’invitation de vos fédérations. La passerelle migre sa base de données et ne peut pas revenir à la version 0.12 ni à une version antérieure. La phrase de récupération ne restaure pas l’état des canaux LDK.

Notes de version de Fedimint : ${upstreamReleases}`,
  },
  migrations: {
    // Preserve this downgrade boundary for databases migrated by gatewayd 0.13.
    down: IMPOSSIBLE,
  },
})
