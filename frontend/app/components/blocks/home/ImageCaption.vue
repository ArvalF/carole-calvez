<script setup lang="ts">
import type { ImageCaptionBlock } from '#shared/types/blocks'

/** Grande image légendée suivie d'un texte de conclusion. */
defineProps<{
  block: ImageCaptionBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="pt-4.75 lg:px-edge lg:pt-28.25"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <div class="lg:mx-auto lg:max-w-content">
      <UiFigure
        :figure="block.figure"
        sizes="(min-width: 64rem) 67.625rem, 100vw"
        image-class="aspect-image-caption-sm w-full lg:aspect-image-caption"
        caption-class="px-edge lg:px-0"
      />
      <StrapiRichText
        :content="block.text"
        class="mx-auto mt-13.5 max-w-mobile-text px-gutter max-lg:box-content text-center text-lead-md lg:mt-1.75 lg:max-w-lead lg:px-0 lg:text-left lg:text-lead"
      />
    </div>
  </section>
</template>
