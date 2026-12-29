/**
 * Verrou temporaire : tant qu'il est actif, seuls les visiteurs ayant le mot de passe accèdent au site.
 * Réglé dans `.env` : `NUXT_SITE_LOCK_ENABLED` et `NUXT_SITE_LOCK_PASSWORD` (aucun rebuild nécessaire).
 * Un middleware Nitro passe avant le cache des pages : la page de verrouillage n'y entre jamais.
 */
export default defineEventHandler(async (event) => {
  const { siteLock } = useRuntimeConfig(event)
  if (!siteLock.enabled) return

  // Appels internes du rendu serveur (`$fetch('/api/cms/…')`) et prérendu : pas de vraie requête HTTP
  if ('__unenv__' in event.node.req) return

  // Sans mot de passe défini, aucun jeton n'est valable : personne n'entre
  const token = siteLock.password ? await siteLockToken(String(siteLock.password)) : null
  if (token && getCookie(event, SITE_LOCK_COOKIE) === token) return

  setResponseHeaders(event, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' })

  if (event.path.startsWith('/api/')) {
    throw createError({ statusCode: 401, statusMessage: 'Site verrouille' })
  }

  let invalid = false
  if (event.method === 'POST') {
    const body = await readBody(event).catch(() => null)
    if (token && await siteLockToken(String(body?.password ?? '')) === token) {
      setCookie(event, SITE_LOCK_COOKIE, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: getRequestProtocol(event) === 'https',
        path: '/',
        maxAge: SITE_LOCK_MAX_AGE,
      })
      // Retour à la page demandée ; un seul « / » initial, sinon `//domaine` mènerait hors du site
      return sendRedirect(event, event.path.replace(/^[/\\]+/, '/'), 303)
    }
    invalid = true
  }

  // Statut 200 : deploy/common.sh vérifie que le site répond après chaque relance
  setResponseHeader(event, 'Content-Type', 'text/html; charset=utf-8')
  return siteLockPage(invalid)
})
