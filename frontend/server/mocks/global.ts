import type { Global } from '#shared/types/global'
import { mockDocument } from './media'

export const globalMock: Global = {
  ...mockDocument(1, 'global'),
  siteName: 'Bureau Carole Calvez',
  tagline: 'Recherche, Création et Scénographie olfactive',
  navigation: [
    { id: 1, label: 'Le laboratoire', url: '/laboratoire', action: null },
    { id: 2, label: 'Réalisations', url: '/projets', action: null },
    { id: 3, label: 'Conférences', url: '/conferences', action: null },
    { id: 4, label: 'À propos', url: null, action: 'about' },
  ],
  languageSwitchLabel: 'Fr/En',
  contactTitle: 'Restons en contact',
  contactSubtitle: 'Projets, commandes et collaborations',
  newsletterPlaceholder: 'Entrer votre email',
  newsletterButtonLabel: 'S’inscrire',
  socialLinks: [
    { id: 1, label: 'Instagram', url: 'https://www.instagram.com/bureaucarolecalvez' },
    { id: 2, label: 'LinkedIn', url: 'https://www.linkedin.com' },
    { id: 3, label: 'Email', url: 'mailto:hello@bureaucarolecalvez.com' },
  ],
  credits: [
    { id: 1, role: 'Design by', name: 'BUREAU FRITIAU' },
    { id: 2, role: 'Development by', name: 'Hector' },
    { id: 3, role: 'Photography by', name: 'John Doe and Jane Doe' },
    { id: 4, role: 'Accompagnement stratégique et éditorial', name: 'Lisa Cadot' },
  ],
  defaultSeo: {
    id: 1,
    metaTitle: 'Bureau Carole Calvez',
    metaDescription: 'Recherche, Création et Scénographie olfactive',
    shareImage: null,
  },
}
