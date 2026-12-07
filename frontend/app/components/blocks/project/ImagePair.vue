<script setup lang="ts">
import type { ProjectImagePairBlock } from '#shared/types/project'

/** Deux images légendées côte à côte, alignées en haut (empilées sur mobile). */
defineProps<{
  block: ProjectImagePairBlock
}>()
</script>

<template>
  <section class="px-edge pt-5 lg:pt-30">
    <div class="flex flex-col gap-5 lg:mx-auto lg:max-w-content lg:flex-row lg:items-start lg:gap-project-pair-gap">
      <UiFigure
        v-for="item in block.items"
        :key="item.id"
        :figure="item.figure"
        sizes="(min-width: 64rem) 33.3125rem, 100vw"
        :image-class="item.format === 'portrait'
          ? 'aspect-project-figure-sm w-full lg:aspect-project-pair-portrait'
          : 'aspect-project-figure-sm w-full lg:aspect-project-pair-landscape'"
        class="lg:min-w-0 lg:flex-1"
      />
    </div>
  </section>
</template>
