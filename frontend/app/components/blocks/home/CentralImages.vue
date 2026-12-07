<script setup lang="ts">
import type { CentralImagesBlock } from '#shared/types/blocks'

/** Images centrées pleine largeur, chacune suivie de sa légende. */
defineProps<{
  block: CentralImagesBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="flex flex-col gap-section-xs pt-15 lg:px-central lg:pt-26.75"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <UiFigure
      v-for="(figure, index) in block.figures"
      :key="figure.id"
      :figure="figure"
      :index="index + 1"
      sizes="100vw"
      image-class="aspect-central-sm w-full lg:aspect-central"
      caption-class="px-edge lg:px-1.5"
    />
  </section>
</template>
