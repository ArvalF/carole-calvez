import type { StrapiBlockBase, StrapiDocument, StrapiMedia, StrapiSeo } from './strapi'
import type { Figure, Project } from './content'

/** `laboratory.intro` — grande phrase d'introduction centrée */
export interface LaboratoryIntroBlock extends StrapiBlockBase {
  __component: 'laboratory.intro'
  /** Markdown */
  text: string
}

/** Axe de recherche (composant `laboratory.axis`) : image, intitulé numéroté et texte */
export interface LaboratoryAxis {
  id: number
  image: StrapiMedia
  /** « [ Explore des ressources… ] » — affiché en capitales, retours à la ligne (`\n`) conservés */
  title: string
  /** Markdown */
  text: string
}

/** `laboratory.axes` — grille de 2 colonnes d'axes et petite image légendée en dernière case */
export interface LaboratoryAxesBlock extends StrapiBlockBase {
  __component: 'laboratory.axes'
  axes: LaboratoryAxis[]
  figure: Figure | null
}

export type LaboratoryBlock = LaboratoryIntroBlock | LaboratoryAxesBlock

export type LaboratoryBlockComponent = LaboratoryBlock['__component']

/** Projet mis en avant dans la bande « [ AUTRES RÉALISATIONS ] » */
export type LaboratoryRelatedProject = Pick<Project, 'id' | 'documentId' | 'title' | 'slug' | 'year' | 'cover'>

/** Single type `laboratory` (page /laboratoire) */
export interface Laboratory extends StrapiDocument {
  /** Titre de la page (h1 masqué, repli SEO) : « Le laboratoire » */
  title: string
  blocks: LaboratoryBlock[]
  /** Intitulé de la bande : « Autres réalisations » */
  relatedTitle: string | null
  /** Relation vers `projects` */
  relatedProjects: LaboratoryRelatedProject[]
  seo: StrapiSeo | null
}
