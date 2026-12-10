import type { Laboratory } from '#shared/types/laboratory'
import { mockDocument, mockFigure, mockMedia } from './media'
import { projectsMock } from './projects'

/** Single type `laboratory` (page /laboratoire) */
export const laboratoryMock: Laboratory = {
  ...mockDocument(1, 'laboratory'),
  title: 'Le laboratoire',
  seo: {
    id: 1,
    metaTitle: 'Le laboratoire',
    metaDescription: 'Le Bureau CC est un laboratoire de recherche, d’expérimentation et de création dédié à l’odeur.',
    shareImage: mockMedia('flacons-grille'),
  },
  blocks: [
    {
      id: 1,
      __component: 'laboratory.intro',
      text: 'Le Bureau CC est un laboratoire de recherche, d’expérimentation et de création dédié à l’odeur, qui...',
    },
    {
      id: 2,
      __component: 'laboratory.axes',
      axes: [
        {
          id: 1,
          image: mockMedia('flacons-grille', 'Flacons d’essences alignés sur une grille'),
          title: '[ S’interroge sur le pouvoir\nsensoriel de l’odeur ]',
          text: 'Comment habiller un lieu par l’odeur ? Constituer un patrimoine olfactif autour d’un paysage ou d’un savoir-faire ? Faire dialoguer l’odeur avec la couleur et la matière ? Donner à ressentir une oeuvre à un public en situation de handicap ? Raconter une absence, un son, un souvenir, un concept ? Comment créer l’odeur de ce qui n’en a pas, ou recréer la mémoire olfactive de ce qui n’est plus ?',
        },
        {
          id: 2,
          image: mockMedia('plateau-flacons', 'Flacons et verrerie sur un plateau en verre'),
          title: '[ Explore des ressources autant\nhistoriques et scientifiques\nque poétiques ]',
          text: 'Contenus scientifiques, analyses sensorielles, études historiques ou archéologiques, témoignages, textes littéraires, échantillons de terrain, dégustations, entretiens, formes, architectures, couleurs, émotions, sensations…',
        },
        {
          id: 3,
          image: mockMedia('pipettes-flacons', 'Pipettes et flacons sur une table blanche'),
          title: '[ Croise les regards\net les expertises ]',
          text: 'Un travail mené en association avec des scientifiques, historiens, artistes, oenologues, architectes, scénographes, philosophes, designers, restaurateurs, ergothérapeutes, conservateurs, commissaires d’exposition, chimistes, archéologues, muséologues, neurobiologistes, anthropologues, compositeurs…',
        },
        {
          id: 4,
          image: mockMedia('mains-balance', 'Mains posant un bécher sur une balance de précision'),
          title: '[ Compose des odeurs\nsur-mesure ]',
          text: 'De la plus abstraite à la plus figurative : l’odeur du toucher de la craie, du bruit des racines, d’un cépage oublié, de la chambre d’un poète, d’une superstition maritime, du silence du blanc, des bords de Loire, d’un avion, de la momification, de l’haleine du Platéosaure, des ateliers du Mobilier National, du four à bois des Jeux Olympiques...',
        },
        {
          id: 5,
          image: mockMedia('carte-echantillons', 'Carte d’échantillons olfactifs tenue à bout de bras'),
          title: '[ Met en récit\net en espace ]',
          text: 'En imaginant des scénarios pour donner vie aux odeurs au contact des publics, sous forme d’expériences multisensorielles, d’installations immersives, de parcours scénographiques, de malles sensorielles, d’objets, d’expositions ou d’événements.',
        },
        {
          id: 6,
          image: mockMedia('coupe-verre', 'Coupe en cristal remplie de matières végétales'),
          title: '[ Développe une matériauthèque\ntechnique ]',
          text: 'Dédiée à l’élaboration de dispositifs de diffusion sur-mesure et innovants, pour apporter du conseil et des réponses techniques adaptées à chaque projet.',
        },
        {
          id: 7,
          image: mockMedia('mouillettes', 'Mouillettes annotées de noms d’odeurs'),
          title: '[ Accompagne la réflexion\nsur les mots ]',
          text: 'Comment parler des odeurs, les décrire et les raconter ? Un engagement qui se prolonge par du conseil éditorial, de la formation et l’animation de médiations.',
        },
      ],
      figure: mockFigure('portrait-carole-calvez', 'Portrait de Carole Calvez'),
    },
  ],
  relatedTitle: 'Autres réalisations',
  relatedProjects: projectsMock.map(({ id, documentId, title, slug, year, cover }) => ({ id, documentId, title, slug, year, cover })),
}
