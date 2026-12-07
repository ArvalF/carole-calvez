import type { Global } from '#shared/types/global'

/** Données globales (navigation, pied de page) — un seul fetch partagé, clé `strapi:global`. */
export function useGlobal() {
  return useStrapiSingle<Global>('global', {
    populate: {
      navigation: true,
      socialLinks: true,
      credits: true,
      defaultSeo: { populate: { shareImage: true } },
    },
  })
}
