<script setup lang="ts">
import type { SmallImageBlock } from '#shared/types/blocks'

/** Petite image centrée et sa légende. */
defineProps<{
  block: SmallImageBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="pt-30 lg:pt-41.25"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <UiFigure
      :figure="block.figure"
      format="medium"
      sizes="(min-width: 64rem) 30rem, 15.8125rem"
      image-class="aspect-3/4 w-full"
      class="mx-auto w-small-image-sm lg:w-small-image"
    />
  </section>
</template>
