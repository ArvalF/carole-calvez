import type { StrapiSeo } from '#shared/types/strapi'

interface SeoFallback {
  title: string
  description?: string
}

/** Métadonnées de page depuis le composant Strapi `shared.seo`, avec valeurs de repli. */
export function useStrapiSeo(seo: MaybeRefOrGetter<StrapiSeo | null | undefined>, fallback: MaybeRefOrGetter<SeoFallback>) {
  const { pick } = useStrapiMedia()
  const requestUrl = useRequestURL()

  const title = computed(() => toValue(seo)?.metaTitle ?? toValue(fallback).title)
  const description = computed(() => toValue(seo)?.metaDescription ?? toValue(fallback).description ?? '')
  const image = computed(() => {
    const url = pick(toValue(seo)?.shareImage, 'large')?.url
    if (!url) return undefined
    return url.startsWith('http') ? url : new URL(url, requestUrl.origin).href
  })

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
}
