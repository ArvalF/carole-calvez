import type { StrapiFormatName, StrapiMedia, StrapiMediaFormat } from '#shared/types/strapi'

type Variant = Pick<StrapiMediaFormat, 'url' | 'width' | 'height'>

const FORMAT_ORDER = ['large', 'medium', 'small', 'thumbnail']

/** Résolution des URLs et des formats d'images Strapi (formats lus dynamiquement, repli sur l'original). */
export function useStrapiMedia() {
  const baseUrl = useStrapiBaseUrl()
  const appBaseUrl = useRuntimeConfig().app.baseURL.replace(/\/$/, '')

  /**
   * Les uploads du provider local Strapi (`/uploads/…`) sont servis par le CMS ; les URLs absolues (S3/CDN) sont conservées.
   * Les autres chemins absolus (fichiers de `public/`, ex. mocks) sont préfixés par la base de l'app (GitHub Pages : `/<repo>/`).
   */
  const resolveUrl = (url?: string | null): string => {
    if (!url) return ''
    if (/^https?:\/\//.test(url)) return url
    if (url.startsWith('/uploads/')) return `${baseUrl}${url}`
    return url.startsWith('/') ? `${appBaseUrl}${url}` : url
  }

  /** Variantes disponibles (hors thumbnail recadré), original inclus, triées par largeur */
  const variants = (media: StrapiMedia): Variant[] => {
    const list: Variant[] = Object.entries(media.formats ?? {})
      .filter((entry): entry is [string, StrapiMediaFormat] => Boolean(entry[1]) && entry[0] !== 'thumbnail')
      .map(([, format]) => format)
    list.push({ url: media.url, width: media.width, height: media.height })
    return list.filter(variant => variant.width).sort((a, b) => a.width - b.width)
  }

  /** Format demandé, sinon le plus grand format inférieur, sinon l'original */
  const pick = (media: StrapiMedia | null | undefined, wanted: StrapiFormatName = 'medium'): Variant | null => {
    if (!media) return null
    const exact = media.formats?.[wanted]
    if (exact) return { url: resolveUrl(exact.url), width: exact.width, height: exact.height }
    const start = FORMAT_ORDER.indexOf(wanted)
    const fallback = FORMAT_ORDER.slice(start + 1).map(name => media.formats?.[name]).find(Boolean)
    const source = fallback ?? media
    return { url: resolveUrl(source.url), width: source.width, height: source.height }
  }

  const srcset = (media: StrapiMedia): string =>
    variants(media).map(variant => `${resolveUrl(variant.url)} ${variant.width}w`).join(', ')

  const alt = (media: StrapiMedia | null | undefined, fallback = ''): string =>
    media?.alternativeText ?? fallback

  return { resolveUrl, pick, srcset, variants, alt }
}
