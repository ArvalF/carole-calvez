<script setup lang="ts">
import type { ProjectCoverBlock } from '#shared/types/project'

/** Image d'ouverture : pleine largeur (paysage) ou centrée (portrait) sur desktop, plein écran sur mobile. */
const props = defineProps<{
  block: ProjectCoverBlock
}>()

const isPortrait = computed(() => props.block.format === 'portrait')
</script>

<template>
  <div class="pt-1.5 lg:px-edge lg:pt-20.5">
    <StrapiImage
      :media="block.image"
      format="large"
      :sizes="isPortrait ? '(min-width: 64rem) 41.97rem, 100vw' : '100vw'"
      priority
      class="aspect-project-cover-sm w-full"
      :class="isPortrait ? 'lg:mx-auto lg:aspect-project-cover-portrait lg:max-w-project-portrait' : 'lg:aspect-project-cover'"
    />
  </div>
</template>
