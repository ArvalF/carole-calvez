import { z } from 'zod'

const bodySchema = z.object({
  email: z.email(),
  /** Champ piège anti-spam : doit rester vide */
  website: z.string().max(0).optional(),
})

/** Inscription à la newsletter — à brancher sur le fournisseur d'emailing retenu. */
export default defineEventHandler(async (event) => {
  const result = await readValidatedBody(event, body => bodySchema.safeParse(body))
  if (!result.success) {
    throw createError({ statusCode: 422, statusMessage: 'Adresse email invalide' })
  }
  return { ok: true }
})
