import type { ProjectBlock, ProjectCard, ProjectCreation, ProjectDetail, ProjectFact, ProjectOverviewBlock } from '#shared/types/project'
import type { MockMediaName } from './media-catalog'
import { mockDocument, mockFigure, mockMedia } from './media'

const excerpt = 'Invitation à concevoir la partie olfactive de l’installation d’Anaïs Tondeur pour l’exposition temporaire *Platéosaure, ceci est un dinosaure* présentée au Muséum d’Histoire naturelle de Neuchâtel.'

const context = 'Invitation à concevoir la partie olfactive de l’installation d’Anaïs Tondeur pour l’exposition temporaire *Platéosaure, ceci est un dinosaure* présentée au Muséum d’Histoire naturelle de Neuchâtel (CH)'

/** Fiches de la colonne de droite (communes aux projets de maquette) */
const facts: ProjectFact[] = [
  {
    id: 1,
    label: 'Sujet d’étude',
    text: 'Comment incarner la présence vivante d’une espèce disparue il y a 210 millions d’années ? Comment donner à sentir le souffle d’un dinosaure dans un espace de 10m2 sans envahir l’espace ?',
    expanded: true,
  },
  {
    id: 2,
    label: 'Collaborateurs & contributeurs',
    text: 'Co-création avec Anaïs Tondeur, artiste plasticienne.\\\nAvec la contribution de Grégoire Bosset assisté de Dimitri Siig (développement et réalisation), Aurèle Louis (composition sonore), Roland Salesse (neurobiologie de l’olfaction, INRA), Marc Higgin (anthropologue, CRESSON, CNRS)',
    expanded: true,
  },
  {
    id: 3,
    label: 'Odeur(s) créée(s)',
    text: [
      'Reconstitution de l’odeur centrale de l’installation, l’haleine du Platéosaure, comprenant :\\',
      '– la macération de plusieurs semaines des prêles et des fougères, plantes proches de celles dont se nourrissait l’animal\\',
      '– l’évaluation au nez et développement de la première formule de parfum d’après les notes olfactives des macérats évoquant le citron confit, la peau de poisson, le champignon ou la térébenthine',
      '',
      'Création de 2 odeurs supplémentaires (terreuse et herbacée)',
    ].join('\n'),
    expanded: false,
  },
  {
    id: 4,
    label: 'Incarnation, scénographie & diffusion',
    text: 'Dans une pièce sombre, sans cartel annonçant l’effluve, le visiteur était préparé à percevoir une odeur faible avec la mise en place d’un rideau olfactif disposé à l’entrée de la salle servant de premier signal odorant, celui de la terre. Une très légère odeur herbacée flottait ensuite dans l’espace, disparaissant au moment du souffle pour réapparaître par la suite. Une brume figurait le souffle et la perception de l’haleine. L’objectif était de tromper le cerveau du visiteur pour garantir une expérience réussie.\n\nRéalisation d’un cahier des charges de la scénographie. Etude de la perception des odeurs dans l’espace : détermination du matériel, des dispositifs de diffusion et des emplacements réflexion sur la maîtrise spatiale du souffle et de l’haleine diffusés.',
    expanded: false,
  },
]

const pyramid = [
  { id: 1, label: 'Top notes', text: 'Bergamotes, rose, jasmin' },
  { id: 2, label: 'Middle notes', text: 'Baies, cardamome, sauge' },
  { id: 3, label: 'Base notes', text: 'Ambre, cerfeuil, patchouli' },
]

/** Réalisations olfactives (4 colonnes dans la maquette 01, 3 dans la maquette 02) */
const creations: ProjectCreation[] = [
  { id: 1, name: 'La salle à manger', notes: [{ id: 4, label: null, text: 'Notes aqueuses\nNotes brumeuses' }] },
  { id: 2, name: 'La chambre', notes: pyramid },
  { id: 3, name: 'La salle à manger', notes: [{ id: 5, label: null, text: 'Notes aqueuses' }] },
  { id: 4, name: 'La salle de bain', notes: pyramid },
]

const overview = (id: number, figures: MockMediaName[], creationCount: number): ProjectOverviewBlock => ({
  id,
  __component: 'project.overview',
  contextLabel: 'Contexte',
  context,
  figures: figures.map(name => mockFigure(name)),
  creationsLabel: 'Réalisations olfactives',
  creations: creations.slice(0, creationCount),
  facts,
})

/** Maquette « PROJET DÉTAIL 01 » : image d'ouverture paysage, galerie complète */
const layoutFull = (): ProjectBlock[] => [
  { id: 1, __component: 'project.cover', image: mockMedia('chrysanthemes-flou', 'Chrysanthèmes blancs photographiés en mouvement'), format: 'landscape' },
  overview(2, ['verrerie-noir-blanc', 'villa-savoye'], 4),
  { id: 3, __component: 'project.image', figure: mockFigure('verres-nikon'), format: 'landscape' },
  {
    id: 4,
    __component: 'project.image-pair',
    items: [
      { id: 1, figure: mockFigure('villa-savoye'), format: 'landscape' },
      { id: 2, figure: mockFigure('verrerie-noir-blanc'), format: 'portrait' },
    ],
  },
  {
    id: 5,
    __component: 'project.image-pair',
    items: [
      { id: 3, figure: mockFigure('villa-savoye'), format: 'portrait' },
      { id: 4, figure: mockFigure('verrerie-noir-blanc'), format: 'portrait' },
    ],
  },
  { id: 6, __component: 'project.image', figure: mockFigure('fleur-hellebore'), format: 'portrait' },
]

/** Maquette « PROJET DÉTAIL 02 » : image d'ouverture portrait, une seule grande image */
const layoutShort = (): ProjectBlock[] => [
  { id: 1, __component: 'project.cover', image: mockMedia('villa-savoye', 'La Villa Savoye au crépuscule'), format: 'portrait' },
  overview(2, ['verrerie-noir-blanc'], 3),
  { id: 3, __component: 'project.image', figure: mockFigure('fleur-hellebore'), format: 'portrait' },
]

const project = (
  id: number,
  slug: string,
  title: string,
  cover: MockMediaName,
  blocks: ProjectBlock[],
): ProjectDetail => ({
  ...mockDocument(id, `project-${slug}`),
  title,
  slug,
  year: '2026',
  subtitle: 'Natures intérieures',
  category: 'Création de parfum',
  client: 'Musée d’Histoire Naturelle',
  excerpt,
  cover: mockMedia(cover),
  seo: null,
  blocks,
  relatedTitle: 'Autres réalisations',
  relatedProjects: [],
})

const projects: ProjectDetail[] = [
  project(1, 'la-villa-savoye', 'La Villa Savoye', 'fleur-hellebore', layoutFull()),
  project(2, 'la-demeure-de-ronsar', 'La Demeure de Ronsar', 'exposition-visiteurs', layoutShort()),
  project(3, 'la-momification-egyptienne', 'La momification égyptienne', 'verrerie-noir-blanc', layoutFull()),
  project(4, 'le-plateosaure', 'Le Plaétosaure', 'portfolio-gants', layoutShort()),
]

const toCard = ({ id, documentId, title, slug, cover }: ProjectDetail): ProjectCard => ({ id, documentId, title, slug, cover })

/** Collection `projects` — triée par date d'affichage décroissante côté Strapi ; relation `relatedProjects` = les autres projets */
export const projectsMock: ProjectDetail[] = projects.map(item => ({
  ...item,
  relatedProjects: projects.filter(other => other.id !== item.id).map(toCard),
}))
