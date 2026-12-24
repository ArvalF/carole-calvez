import type { HomePage } from '#shared/types/home'
import { mockDocument, mockFigure, mockMedia } from './media'
import { projectsMock } from './projects'
import { conferencesMock } from './conferences'

const question = 'Comment habiller un lieu par l’odeur ? Constituer un patrimoine olfactif autour d’un paysage ou d’un savoir-faire ? Faire dialoguer l’odeur avec la couleur et la matière ? Donner à ressentir une oeuvre à un public en situation de handicap ? Raconter une absence, un son, un souvenir, un concept ? Comment créer l’odeur de ce qui n’en a pas, ou recréer la mémoire olfactive de ce qui n’est plus ?'

export const homePageMock: HomePage = {
  ...mockDocument(1, 'home-page'),
  seo: {
    id: 1,
    metaTitle: 'Accueil',
    metaDescription: 'Pour Carole Calvez, l’odeur est un médium vivant qui accompagne objet, espace, geste, mémoire et histoires.',
    shareImage: mockMedia('fleur-blanche-orange'),
  },
  blocks: [
    {
      id: 1,
      __component: 'home.hero',
      title: 'Recherche, Création et Scénographie olfactive',
      duos: [
        {
          id: 1,
          left: mockMedia('fleur-blanche-orange', 'Fleur blanche photographiée en mouvement sur fond orange'),
          right: mockMedia('flacon-curcuma', 'Ballon de laboratoire et flacon d’extrait de curcuma'),
        },
        {
          id: 2,
          left: mockMedia('flacon-curcuma', 'Ballon de laboratoire et flacon d’extrait de curcuma'),
          right: mockMedia('fleur-blanche-orange', 'Fleur blanche photographiée en mouvement sur fond orange'),
        },
      ],
    },
    {
      id: 2,
      __component: 'home.main-description',
      text: 'Pour Carole Calvez, l’odeur est un médium vivant qui accompagne objet, espace, geste, mémoire et histoires. Celle que l’on qualifie de Nez des musées explore l’invisible pour la culture, la science et le design en matérialisant l’impalpable : l’haleine d’un dinosaure, l’odeur d’une courbe, celle du bonheur.',
    },
    {
      id: 3,
      __component: 'home.projects',
      navTitle: 'Laboratoire de recherche',
      intro: 'Le Bureau CC est un laboratoire de recherche, d’expérimentation et de création dédié à l’odeur, qui...',
      items: [
        { id: 1, title: '[ EXPLORER DES RESSOURCES\nAUTANT HISTORIQUES ET SCIENTIFIQUES QUE POÉTIQUES ]', text: question },
        { id: 2, title: '[ COMPOSER\nDES ODEURS SUR-MESURE ]', text: `${question} ${question}` },
        { id: 3, title: '[ EXPLORER DES RESSOURCES\nAUTANT HISTORIQUES ET SCIENTIFIQUES QUE POÉTIQUES ]', text: question },
        { id: 4, title: '[ COMPOSER\nDES ODEURS SUR-MESURE ]', text: `${question} Donner à ressentir une oeuvre à un public en situation de handicap ? Raconter une absence, un son, un souvenir, un concept ? Comment créer l’odeur de ce qui n’en a pas, ou recréer la mémoire olfactive de ce qui n’est plus ?` },
      ],
      link: { id: 1, label: 'Tout voir', url: '/laboratoire' },
      figure: mockFigure('paillasse-flacons'),
    },
    {
      id: 4,
      __component: 'home.image-caption',
      navTitle: 'Un regard curatorial',
      figure: mockFigure('reflets-bleus-flou'),
      text: 'Par l’alchimie qui lie l’odeur au paysage, à la couleur et à la matière, Carole Calvez développe un regard curatorial poétique et technique, et scénarise des expériences immersives en collaboration avec institutions, artistes, chercheurs et marques.',
    },
    {
      id: 5,
      __component: 'home.triptych',
      navTitle: 'Tryptique fondateur',
      intro: 'La rigueur scientifique et l’approche poétique et plastique de Carole Calvez, Parfumeure et Designer d’odeurs, s’enracinent dans un triptyque fondateur de son parcours et de la rencontre avec leurs acteurs.',
      columns: [
        {
          id: 1,
          heading: '[ CULTURE ET PATRIMOINE ]',
          image: mockMedia('buste-platre'),
          label: 'Transmettre',
          title: 'L’odeur comme médium d’incarnation.',
          description: 'Scénographies d’exposition, muséographies et dispositifs de médiation immersifs',
          partnersLabel: 'En dialogue avec',
          partners: 'Institutions culturelles, commissaires d’exposition et scénographes.',
        },
        {
          id: 2,
          heading: '[ SCIENCE ET HISTOIRE ]',
          image: mockMedia('bocal-verre'),
          label: 'Préserver',
          title: 'L’odeur comme médium de documentation',
          description: 'Reconstitutions historiques et archéologiques, études olfactives et protocoles de recherche académique.',
          partnersLabel: 'En dialogue avec',
          partners: 'Institutions scientifiques, chercheurs, historiens et archéologues.',
        },
        {
          id: 3,
          heading: '[ ART ET DESIGN ]',
          image: mockMedia('rosace-verre'),
          label: 'Créer',
          title: 'L’odeur comme médium d’experimentation',
          description: 'Co-création d’objets, installations artistiques, performances et recherches conceptuelles ou plastiques',
          partnersLabel: 'En dialogue avec',
          partners: 'Artistes, designers, architectes et artisans.',
        },
      ],
    },
    {
      id: 6,
      __component: 'home.image-text',
      navTitle: 'Territoires d’expression',
      figure: mockFigure('verrerie-fond-noir'),
      text: 'Cette approche s’étend aujourd’hui à de nouveaux territoires : les espaces de vie, d’accueil et de soin (Architecture, Hospitalité, Care Design), ainsi que les projets d’exception pour des Maisons, fondations et marques (identités olfactives, éditions limitées, scénographies d’événements). Elle mène également des explorations artistiques libres autour de l’odeur. Ses créations ont notamment été exposées à la *Milano Design Week* et *Art Basel*.',
    },
    {
      id: 7,
      __component: 'home.central-images',
      navTitle: null,
      figures: [mockFigure('tourbillon-fleurs')],
    },
    {
      id: 8,
      __component: 'home.references-index',
      navTitle: 'Index de références',
      title: 'INDEX DES RÉFÉRENCES (PROJETS & RECHERCHES)',
      subtitle: 'Une sélection de cas d’étude documentés et l’historique',
      projects: projectsMock.map(({ id, documentId, title, slug, year, subtitle }) => ({ id, documentId, title, slug, year, subtitle })),
      link: { id: 2, label: 'Tout voir', url: '/projets' },
    },
    {
      id: 9,
      __component: 'home.small-image',
      navTitle: null,
      figure: mockFigure('fleurs-rouges-flou'),
    },
    {
      id: 10,
      __component: 'home.interventions-index',
      navTitle: 'Conférences et enseignement',
      title: 'INDEX DES INTERVENTIONS (CONFÉRENCES & ENSEIGNEMENT)',
      subtitle: 'Un aperçu des interventions, conférences, formations et ateliers',
      conferences: conferencesMock.map(({ id, documentId, title, slug, event, year }) => ({ id, documentId, title, slug, event, year })),
      link: { id: 3, label: 'Tout voir', url: '/conferences' },
    },
  ],
}
