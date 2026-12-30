import { z } from 'zod'

const bodySchema = z.object({
  email: z.email().max(254),
  /** Champ piège anti-spam : doit rester vide */
  website: z.string().max(0).optional(),
})

const HOUR = 60 * 60 * 1000
/** Plusieurs personnes peuvent partager une adresse IP (wifi d'une conférence…) : ne pas descendre trop bas */
const MAX_PER_VISITOR_PER_HOUR = 10
/** Protège le carnet même si un robot change d'adresse IP */
const MAX_PER_DAY = 100

const countForVisitor = createWindowCounter(HOUR)
const countForSite = createWindowCounter(24 * HOUR)

/** Inscription à la newsletter : l'adresse est ajoutée au carnet Infomaniak Contacts. */
export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, body => bodySchema.safeParse(body))
  if (!result.success) {
    throw createError({ statusCode: 422, statusMessage: 'Adresse email invalide' })
  }

  // X-Real-IP est écrit par Nginx (deploy/setup.sh), un visiteur ne peut pas le falsifier ; absent en local
  const visitor = getRequestHeader(event, 'x-real-ip') ?? getRequestIP(event) ?? 'inconnu'
  if (countForVisitor(visitor) > MAX_PER_VISITOR_PER_HOUR) {
    throw createError({ statusCode: 429, statusMessage: 'Trop de demandes' })
  }
  const today = countForSite('total')
  if (today > MAX_PER_DAY) {
    // Une seule alerte par période, pour ne pas remplir les logs
    if (today === MAX_PER_DAY + 1) console.warn(`[newsletter] limite de ${MAX_PER_DAY} inscriptions par jour atteinte`)
    throw createError({ statusCode: 429, statusMessage: 'Trop de demandes' })
  }

  const { url, user, password } = useRuntimeConfig(event).contacts
  try {
    // String() : Nitro convertit en nombre une variable d'environnement qui ne contient que des chiffres
    await addNewsletterContact({ url, user: String(user), password: String(password) }, result.data.email)
  }
  catch (error) {
    console.error('[newsletter] inscription non enregistrée :', error instanceof Error ? error.message : error)
    throw createError({ statusCode: 502, statusMessage: 'Inscription indisponible' })
  }
  return { ok: true }
})
