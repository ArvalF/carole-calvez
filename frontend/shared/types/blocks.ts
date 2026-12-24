import type { StrapiBlockBase, StrapiLink, StrapiMedia } from './strapi'
import type { Conference, Figure, Project } from './content'
import type { ProjectImagePairBlock } from './project'

/**
 * Blocs de la dynamic zone `blocks` de la home (`home-page`).
 * `navTitle` (optionnel) alimente l'index de sections de l'en-tête (« I. Laboratoire de recherche »…).
 */
interface NavigableBlock extends StrapiBlockBase {
  navTitle: string | null
}

/** Duo de photos de couverture (composant `home.image-duo`) */
export interface ImageDuo {
  id: number
  left: StrapiMedia
  right: StrapiMedia
}

/** `home.hero` — titre sur un duo de photos plein écran, tiré au hasard à chaque chargement */
export interface HeroBlock extends StrapiBlockBase {
  __component: 'home.hero'
  title: string
  duos: ImageDuo[]
}

/** `home.main-description` — grand texte d'introduction centré */
export interface MainDescriptionBlock extends StrapiBlockBase {
  __component: 'home.main-description'
  text: string
}

/** Élément du bloc projets (composant `home.project-item`) */
export interface ProjectItem {
  id: number
  title: string
  text: string
}

/** `home.projects` — texte introductif, liste numérotée, lien et image finale */
export interface ProjectsBlock extends NavigableBlock {
  __component: 'home.projects'
  intro: string
  items: ProjectItem[]
  link: StrapiLink | null
  figure: Figure | null
}

/** `home.image-caption` — grande image, légende et texte de conclusion */
export interface ImageCaptionBlock extends NavigableBlock {
  __component: 'home.image-caption'
  figure: Figure
  text: string
}

/** Colonne du triptyque (composant `home.triptych-column`) */
export interface TriptychColumn {
  id: number
  heading: string
  image: StrapiMedia
  label: string
  title: string
  description: string
  partnersLabel: string
  partners: string
}

/** `home.triptych` — texte introductif et trois colonnes */
export interface TriptychBlock extends NavigableBlock {
  __component: 'home.triptych'
  intro: string
  columns: TriptychColumn[]
}

/** `home.image-text` — image à gauche, texte descriptif à droite */
export interface ImageTextBlock extends NavigableBlock {
  __component: 'home.image-text'
  figure: Figure
  /** Markdown inline (italique) */
  text: string
}

/** `home.central-images` — images centrées pleine largeur et leurs légendes */
export interface CentralImagesBlock extends NavigableBlock {
  __component: 'home.central-images'
  figures: Figure[]
}

/** `home.references-index` — index des références (projets) */
export interface ReferencesIndexBlock extends NavigableBlock {
  __component: 'home.references-index'
  title: string
  subtitle: string
  projects: Pick<Project, 'id' | 'documentId' | 'title' | 'slug' | 'year' | 'subtitle'>[]
  link: StrapiLink | null
}

/** `home.small-image` — petite image centrée et légende */
export interface SmallImageBlock extends NavigableBlock {
  __component: 'home.small-image'
  figure: Figure
}

/** `home.interventions-index` — index des interventions (conférences) */
export interface InterventionsIndexBlock extends NavigableBlock {
  __component: 'home.interventions-index'
  title: string
  subtitle: string
  conferences: Pick<Conference, 'id' | 'documentId' | 'title' | 'slug' | 'event' | 'year'>[]
  link: StrapiLink | null
}

export type HomeBlock
  = | HeroBlock
    | MainDescriptionBlock
    | ProjectsBlock
    | ImageCaptionBlock
    | TriptychBlock
    | ImageTextBlock
    | CentralImagesBlock
    | ProjectImagePairBlock
    | ReferencesIndexBlock
    | SmallImageBlock
    | InterventionsIndexBlock

export type HomeBlockComponent = HomeBlock['__component']
