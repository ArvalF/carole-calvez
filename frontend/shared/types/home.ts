import type { StrapiDocument, StrapiSeo } from './strapi'
import type { HomeBlock } from './blocks'

/** Single type `home-page` */
export interface HomePage extends StrapiDocument {
  blocks: HomeBlock[]
  seo: StrapiSeo | null
}
