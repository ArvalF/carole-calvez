import { resolveMock } from '../../mocks'

/**
 * Proxy Strapi : cache Nitro, token côté serveur, liste blanche des endpoints.
 * Avec `NUXT_STRAPI_MOCK=true` (défaut), les fixtures de `server/mocks` sont servies à la place.
 */
export default defineCachedEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') ?? ''
  if (!isAllowedCmsEndpoint(path)) {
    throw createError({ statusCode: 404, statusMessage: 'Endpoint CMS inconnu' })
  }

  const { search } = getRequestURL(event)
  const { strapiUrl, strapiToken, strapiMock } = useRuntimeConfig(event)

  if (strapiMock) {
    const data = resolveMock(path, search)
    if (data === undefined) throw createError({ statusCode: 404, statusMessage: 'Mock CMS absent' })
    return data
  }

  return $fetch(`/api/${path}${search}`, {
    baseURL: strapiUrl,
    headers: strapiToken ? { Authorization: `Bearer ${strapiToken}` } : undefined,
  })
}, {
  maxAge: 60,
  swr: true,
  getKey: event => getRequestURL(event).pathname + getRequestURL(event).search,
  shouldBypassCache: () => import.meta.dev,
})
