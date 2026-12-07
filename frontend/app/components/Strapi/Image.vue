<script setup lang="ts">
import type { StrapiFormatName, StrapiMedia } from '#shared/types/strapi'

const props = withDefaults(defineProps<{
  media: StrapiMedia | null | undefined
  /** Format utilisé pour `src` (repli navigateur) */
  format?: StrapiFormatName
  /** Largeur affichée, indispensable pour que `srcset` serve la bonne variante */
  sizes?: string
  /** Texte alternatif ; par défaut `alternativeText` Strapi (vide = image décorative) */
  alt?: string
  /** `true` uniquement pour l'image LCP de la page */
  priority?: boolean
}>(), {
  format: 'medium',
  sizes: '100vw',
  alt: undefined,
  priority: false,
})

const { pick, srcset, alt: altOf } = useStrapiMedia()
const main = computed(() => pick(props.media, props.format))
const isRaster = computed(() => Boolean(props.media?.mime.startsWith('image/') && props.media.mime !== 'image/svg+xml'))
</script>

<template>
  <img
    v-if="main && media"
    :src="main.url"
    :srcset="isRaster ? srcset(media) : undefined"
    :sizes="isRaster ? sizes : undefined"
    :width="main.width"
    :height="main.height"
    :alt="alt ?? altOf(media)"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : 'auto'"
    decoding="async"
    class="object-cover"
  >
</template>
