<script setup lang="ts">
import type { HeroBlock } from '#shared/types/blocks'

/** Titre sur deux photos de couverture, à la hauteur de l'écran (une seule photo sur mobile). */
defineProps<{
  block: HeroBlock
}>()
</script>

<template>
  <section class="relative grid h-svh grid-cols-1 overflow-hidden lg:grid-cols-2">
    <StrapiImage
      v-for="(image, index) in block.images.slice(0, 2)"
      :key="image.id"
      :media="image"
      format="large"
      sizes="(min-width: 64rem) 50vw, 100vw"
      :priority="index === 0"
      class="size-full"
      :class="index > 0 ? 'max-lg:hidden' : ''"
    />
    <div class="absolute inset-0 flex items-center justify-center">
      <h1 class="text-center text-lead text-inverted">
        {{ block.title }}
      </h1>
    </div>
  </section>
</template>
