/** Types génériques Strapi 5 (réponses aplaties, identifiant fonctionnel `documentId`). */

export interface StrapiDocument {
  id: number
  documentId: string
  createdAt: string
  updatedAt: string
  publishedAt: string | null
  locale?: string
}

export interface StrapiMediaFormat {
  name: string
  url: string
  width: number
  height: number
  size: number
  mime: string
  ext: string
  hash: string
}

export type StrapiFormatName = 'thumbnail' | 'small' | 'medium' | 'large' | (string & {})

export interface StrapiMedia {
  id: number
  documentId: string
  url: string
  mime: string
  width: number
  height: number
  alternativeText: string | null
  caption: string | null
  formats: Partial<Record<StrapiFormatName, StrapiMediaFormat>> | null
}

export interface StrapiMeta {
  pagination?: {
    page: number
    pageSize: number
    pageCount: number
    total: number
  }
}

export interface StrapiResponse<T> {
  data: T
  meta: StrapiMeta
}

export interface StrapiBlockBase {
  id: number
  __component: string
}

export interface StrapiQuery {
  populate?: unknown
  fields?: string[]
  filters?: Record<string, unknown>
  sort?: string | string[]
  pagination?: { page?: number, pageSize?: number, start?: number, limit?: number }
  locale?: string
  status?: 'published' | 'draft'
}

/** Composant `shared.seo` */
export interface StrapiSeo {
  id: number
  metaTitle: string
  metaDescription: string
  shareImage: StrapiMedia | null
}

/** Composant `shared.link` — lien interne (`/projets`) ou externe (`https://…`) */
export interface StrapiLink {
  id: number
  label: string
  url: string
}
