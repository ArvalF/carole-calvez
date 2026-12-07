<script setup lang="ts">
import type { ProjectImageBlock } from '#shared/types/project'

/** Grande image légendée dans la colonne de contenu (paysage ou portrait). */
const props = defineProps<{
  block: ProjectImageBlock
}>()

const imageClass = computed(() => props.block.format === 'portrait'
  ? 'aspect-project-figure-sm w-full lg:aspect-project-tall'
  : 'aspect-project-wide-sm w-full lg:aspect-project-wide')
</script>

<template>
  <section class="px-edge pt-5 lg:pt-30">
    <UiFigure
      :figure="block.figure"
      sizes="(min-width: 64rem) 67.625rem, 100vw"
      :image-class="imageClass"
      class="lg:mx-auto lg:max-w-content"
    />
  </section>
</template>
