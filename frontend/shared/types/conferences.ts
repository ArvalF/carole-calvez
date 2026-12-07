import type { StrapiSeo } from './strapi'

/** Single type `conferences-page` (page « Conférences », index des interventions). */
export interface ConferencesPage {
  /** « INDEX DES INTERVENTIONS (CONFÉRENCES & ENSEIGNEMENT) » */
  title: string
  seo: StrapiSeo | null
}
