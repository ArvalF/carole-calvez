import qs from 'qs'
import type { StrapiQuery, StrapiResponse } from '#shared/types/strapi'

/** URL publique de Strapi (médias) — `NUXT_PUBLIC_CMS_URL` */
export const useStrapiBaseUrl = (): string => useRuntimeConfig().public.cmsUrl

const toSearch = (query: StrapiQuery): string => {
  const search = qs.stringify(query, { encodeValuesOnly: true })
  return search ? `?${search}` : ''
}

/**
 * Appel générique au CMS via le proxy Nitro `/api/cms/*` (jamais d'appel direct à Strapi).
 * La clé intègre la requête sérialisée : deux requêtes différentes ne partagent jamais de clé.
 */
export interface StrapiFetchOptions {
  /** Ne bloque pas la navigation (contenu secondaire) */
  lazy?: boolean
  /** `false` : récupéré uniquement côté client */
  server?: boolean
  /** `false` : attendre un appel explicite à `execute()` */
  immediate?: boolean
}

export function useStrapi<T>(key: string, endpoint: string, query: StrapiQuery = {}, options: StrapiFetchOptions = {}) {
  /**
   * Langue transmise à Strapi, lue sur la route (`index___en`) : dans une page, `useRoute()` reste figée
   * pendant la transition, l'ancienne page ne recharge donc pas son contenu dans la nouvelle langue ;
   * dans le layout (en-tête, pied de page…), elle suit la route courante et relance la requête.
   */
  const route = useRoute()
  const { locale } = useI18n()
  const routeLocale = computed(() => String(route.name ?? '').split('___')[1] || locale.value)
  const search = computed(() => toSearch({ ...query, locale: query.locale ?? routeLocale.value }))
  return useFetch<T>(() => `/api/cms/${endpoint}${search.value}`, {
    key: computed(() => `strapi:${key}:${search.value}`),
    deep: false,
    ...options,
  })
}

/** Single type : GET /api/:single */
export function useStrapiSingle<T>(single: string, query: StrapiQuery = {}, options: StrapiFetchOptions = {}) {
  return useStrapi<StrapiResponse<T>>(single, single, query, options)
}

/** Collection : GET /api/:collection */
export function useStrapiCollection<T>(collection: string, query: StrapiQuery = {}, key = collection) {
  return useStrapi<StrapiResponse<T[]>>(key, collection, query)
}

/** Un élément d'une collection par slug — 404 si absent */
export async function useStrapiBySlug<T>(collection: string, slug: string, query: StrapiQuery = {}) {
  if (!/^[\w-]+$/.test(slug)) {
    throw createError({ statusCode: 404, statusMessage: 'Contenu introuvable', fatal: true })
  }
  const response = await useStrapiCollection<T>(collection, {
    ...query,
    filters: { ...query.filters, slug: { $eq: slug } },
    pagination: { pageSize: 1 },
  }, `${collection}:slug:${slug}`)
  const item = computed(() => response.data.value?.data[0] ?? null)
  if (response.error.value) {
    throw createError({ statusCode: response.error.value.statusCode ?? 500, statusMessage: 'Erreur CMS', fatal: true })
  }
  if (!item.value) {
    throw createError({ statusCode: 404, statusMessage: 'Contenu introuvable', fatal: true })
  }
  return { ...response, item }
}
