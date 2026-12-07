import type { StrapiBlockBase, StrapiMedia } from './strapi'
import type { Figure, Project } from './content'

/**
 * Blocs de la dynamic zone `blocks` d'un projet (`projects`, page /projets/:slug).
 * Les deux variantes de la maquette (« PROJET DÉTAIL 01 / 02 ») sont deux compositions de ces mêmes blocs.
 */

/** `project.cover` — image d'ouverture sous le titre */
export interface ProjectCoverBlock extends StrapiBlockBase {
  __component: 'project.cover'
  image: StrapiMedia
  /** `landscape` : pleine largeur (maquette 01) — `portrait` : centrée (maquette 02). Plein écran sur mobile. */
  format: 'landscape' | 'portrait'
}

/** Note d'une réalisation (composant `project.creation-note`) : « TOP NOTES » + « Bergamotes, rose, jasmin » */
export interface ProjectCreationNote {
  id: number
  /** Étiquette facultative (« Top notes ») */
  label: string | null
  /** Retours à la ligne (`\n`) conservés */
  text: string
}

/** Réalisation olfactive (composant `project.creation`) : « La salle à manger » et ses notes */
export interface ProjectCreation {
  id: number
  name: string
  notes: ProjectCreationNote[]
}

/** Fiche de la colonne de droite (composant `project.fact`) : « Sujet d'étude », « Collaborateurs »… */
export interface ProjectFact {
  id: number
  label: string
  /** Markdown */
  text: string
  /** Déplié par défaut dans l'accordéon mobile (toujours déplié sur desktop) */
  expanded: boolean
}

/** `project.overview` — contexte, images, réalisations olfactives et fiches */
export interface ProjectOverviewBlock extends StrapiBlockBase {
  __component: 'project.overview'
  contextLabel: string
  /** Markdown */
  context: string
  figures: Figure[]
  creationsLabel: string | null
  creations: ProjectCreation[]
  facts: ProjectFact[]
}

/** `project.image` — grande image légendée dans la colonne de contenu */
export interface ProjectImageBlock extends StrapiBlockBase {
  __component: 'project.image'
  figure: Figure
  /** `landscape` : 1082 × 637 — `portrait` : 1084 × 1354 */
  format: 'landscape' | 'portrait'
}

/** Image d'une paire (composant `project.pair-item`) */
export interface ProjectPairItem {
  id: number
  figure: Figure
  /** Proportions desktop : `landscape` 533 × 448, `portrait` 533 × 666 */
  format: 'landscape' | 'portrait'
}

/** `project.image-pair` — deux images légendées côte à côte (empilées sur mobile) */
export interface ProjectImagePairBlock extends StrapiBlockBase {
  __component: 'project.image-pair'
  items: ProjectPairItem[]
}

export type ProjectBlock = ProjectCoverBlock | ProjectOverviewBlock | ProjectImageBlock | ProjectImagePairBlock

export type ProjectBlockComponent = ProjectBlock['__component']

/** Vignette de projet (bande « [ AUTRES RÉALISATIONS ] ») */
export type ProjectCard = Pick<Project, 'id' | 'documentId' | 'title' | 'slug' | 'cover'>

/** Projet complet (page détail) */
export interface ProjectDetail extends Project {
  blocks: ProjectBlock[]
  /** Intitulé de la bande de projets liés : « Autres réalisations » */
  relatedTitle: string | null
  /** Relation vers `projects` */
  relatedProjects: ProjectCard[]
}
