import type { StrapiSeo } from './strapi'

/**
 * Single type `projects-page` (page « Tous les projets », route `/projets`).
 */
export interface ProjectsPage {
  /** Titre de l'index fixe desktop : « INDEX DES RÉALISATIONS » */
  indexTitle: string
  /** Titre de page (h1, visible sur mobile) : « INDEX DES RÉFÉRENCES » */
  title: string
  /** Seconde ligne du titre mobile : « (PROJETS & RECHERCHES) » */
  subtitle: string | null
  /** Libellé du lien vers la fiche projet : « Voir » */
  viewLabel: string
  seo: StrapiSeo | null
}
