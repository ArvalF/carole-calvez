import type { StrapiDocument, StrapiMedia, StrapiSeo } from './strapi'

/** Image légendée (composant `shared.figure`) */
export interface Figure {
  id: number
  image: StrapiMedia
  caption: string | null
}

/** Collection `projects` (Réalisations / Index des références) */
export interface Project extends StrapiDocument {
  title: string
  slug: string
  year: string
  /** Sous-titre italique : « Natures intérieures » */
  subtitle: string | null
  /** Catégorie : « Création de parfum » */
  category: string | null
  /** Commanditaire / lieu : « Musée d'Histoire Naturelle » */
  client: string | null
  /** Markdown */
  excerpt: string | null
  cover: StrapiMedia | null
  seo: StrapiSeo | null
}

/** Collection `conferences` (Index des interventions) */
export interface Conference extends StrapiDocument {
  title: string
  slug: string
  /** Type d'intervention : « Conférence », « Atelier »… */
  kind: string
  /** Évènement / lieu : « Maison & Objet » */
  event: string
  year: string
  /** Markdown */
  description: string | null
  figures: Figure[]
}
