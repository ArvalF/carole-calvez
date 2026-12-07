import type { About, AboutEntry } from '#shared/types/global'
import { mockDocument } from './media'

const talks = (): AboutEntry[] => [
  { id: 1, text: '*Horizons, expériences de la matière,* JAD' },
  { id: 2, text: 'Milano Design Week I Labò, Milan' },
  { id: 3, text: '*Palimpsests, Aphorisms & Protocols,* Galerie MFC' },
  { id: 4, text: 'Milano Design Week I Labò, Milan' },
  { id: 5, text: '*Horizons, expériences de la matière,* JAD' },
]

export const aboutMock: About = {
  ...mockDocument(1, 'about'),
  intro: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  cvLabel: '[ Télécharger le CV ]',
  cv: { url: '/mock/cv-carole-calvez.pdf' },
  contactTitle: '[ CONTACT ]',
  contactLines: [
    { id: 1, text: '[hello@bureaucarolecalvez.com](mailto:hello@bureaucarolecalvez.com)' },
    { id: 2, text: '[@bureaucarolecalvez](https://www.instagram.com/bureaucarolecalvez)' },
    { id: 3, text: 'Le JAD – Jardin des Métiers d’Art et du Design. 6 Grande Rue, 92310 Sèvres.' },
  ],
  latestProjectsTitle: '[ DERNIERS PROJETS ]',
  latestProjects: [
    { id: 1, documentId: 'project-villa-savoye', title: 'La Villa Savoye', slug: 'la-villa-savoye' },
    { id: 2, documentId: 'project-demeure-ronsard', title: 'La Demeure de Ronsar', slug: 'la-demeure-de-ronsar' },
    { id: 3, documentId: 'project-momification', title: 'La momification égyptienne', slug: 'la-momification-egyptienne' },
    { id: 4, documentId: 'project-plateosaure', title: 'Le Plaétosaure', slug: 'le-plateosaure' },
    { id: 5, documentId: 'project-momification-2', title: 'La momification égyptienne', slug: 'la-momification-egyptienne' },
  ],
  lists: [
    { id: 1, title: '[ CONFÉRENCES RÉCENTES ]', entries: talks() },
    { id: 2, title: '[ RÉCOMPENSES ]', entries: talks() },
    { id: 3, title: '[ EXPOSITIONS ]', entries: talks() },
  ],
}
