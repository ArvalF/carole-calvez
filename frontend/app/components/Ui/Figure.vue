<script setup lang="ts">
import type { Figure } from '#shared/types/content'
import type { StrapiFormatName } from '#shared/types/strapi'

/** Image Strapi + légende numérotée. La taille de l'image est pilotée par `imageClass`. */
withDefaults(defineProps<{
  figure: Figure
  index?: number
  sizes?: string
  format?: StrapiFormatName
  imageClass?: string
  captionClass?: string
  priority?: boolean
}>(), {
  index: 1,
  sizes: '100vw',
  format: 'large',
  imageClass: 'w-full',
  captionClass: '',
  priority: false,
})
</script>

<template>
  <figure>
    <StrapiImage
      :media="figure.image"
      :format="format"
      :sizes="sizes"
      :priority="priority"
      :class="imageClass"
    />
    <UiCaption
      v-if="figure.caption"
      :text="figure.caption"
      :index="index"
      :class="captionClass"
    />
  </figure>
</template>
