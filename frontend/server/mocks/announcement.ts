import type { Announcement } from '#shared/types/global'
import { mockDocument } from './media'

export const announcementMock: Announcement = {
  ...mockDocument(1, 'announcement'),
  enabled: true,
  repeatDelayHours: 24,
  kicker: 'Prochainement',
  text: 'Découvrez les peintures de Yu Nishimura à travers une expérience sensorielle. [S’inscrire](https://www.lafayetteanticipations.com)',
  details: 'Lafayette Anticipations,\n9 Rue du Plâtre, 75004 Paris',
}
