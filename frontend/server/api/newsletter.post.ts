import { z } from 'zod'

const bodySchema = z.object({
  email: z.email().max(254),
  /** Champ piège anti-spam : doit rester vide */
  website: z.string().max(0).optional(),
})

/** Inscription à la newsletter : l'adresse est ajoutée au carnet Infomaniak Contacts. */
export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, body => bodySchema.safeParse(body))
  if (!result.success) {
    throw createError({ statusCode: 422, statusMessage: 'Adresse email invalide' })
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
