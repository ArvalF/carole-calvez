import { resolveMock } from '../../mocks'

/** Dernière réponse valide par requête : servie si Strapi ne répond plus. */
const lastResponses = new Map<string, unknown>()

/**
 * Seul cache du site (60 s) : un contenu publié dans Strapi est visible au plus tard une minute après.
 * `swr: false` est volontaire : sinon la première visite après expiration, même des heures plus tard,
 * recevrait encore l'ancien contenu.
 */
const fetchCms = defineCachedFunction(async (path: string, search: string): Promise<unknown> => {
  const { strapiUrl, strapiToken } = useRuntimeConfig()
  const url = `/api/${path}${search}`
  try {
    const response = await $fetch<unknown>(url, {
      baseURL: strapiUrl,
      headers: strapiToken ? { Authorization: `Bearer ${strapiToken}` } : undefined,
    })
    lastResponses.set(url, response)
    return response
  }
  catch (error) {
    // 4xx : réponse de Strapi à respecter (contenu dépublié…). Panne ou 5xx : dernier contenu connu
    const status = (error as { statusCode?: number }).statusCode ?? 500
    if (status < 500 || !lastResponses.has(url)) throw error
    console.warn(`[cms] Strapi indisponible (${status}), dernier contenu connu servi : ${path}`)
    return lastResponses.get(url)
  }
}, {
  name: 'cms',
  maxAge: 60,
  swr: false,
  shouldBypassCache: () => import.meta.dev,
})

/**
 * Proxy Strapi : cache Nitro, token côté serveur, liste blanche des endpoints.
 * Avec `NUXT_STRAPI_MOCK=true` (défaut), les fixtures de `server/mocks` sont servies à la place.
 */
export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') ?? ''
  if (!isAllowedCmsEndpoint(path)) {
    throw createError({ statusCode: 404, statusMessage: 'Endpoint CMS inconnu' })
  }

  const { search } = getRequestURL(event)

  if (useRuntimeConfig(event).strapiMock) {
    const data = resolveMock(path, search)
    if (data === undefined) throw createError({ statusCode: 404, statusMessage: 'Mock CMS absent' })
    return data
  }

  return fetchCms(path, search)
})
