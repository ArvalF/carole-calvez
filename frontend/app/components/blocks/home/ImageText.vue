<script setup lang="ts">
import type { ImageTextBlock } from '#shared/types/blocks'

/** Image à gauche (légendée) et texte descriptif à droite. */
defineProps<{
  block: ImageTextBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="pt-15 lg:flex lg:items-start lg:gap-5 lg:px-edge lg:pt-35"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <UiFigure
      :figure="block.figure"
      sizes="(min-width: 64rem) 55rem, 100vw"
      image-class="aspect-image-left-sm w-full lg:aspect-image-left"
      caption-class="px-edge lg:px-0"
      class="lg:w-image-left lg:shrink"
    />
    <StrapiRichText
      :content="block.text"
      class="mx-auto mt-15 max-w-mobile-text px-gutter max-lg:box-content text-center text-lead-md lg:mx-0 lg:mt-0 lg:w-image-left-text lg:max-w-none lg:shrink-0 lg:px-0 lg:text-left lg:text-lead"
    />
  </section>
</template>
