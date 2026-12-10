<script setup lang="ts">
import type { MainDescriptionBlock } from '#shared/types/blocks'

/** Grand texte d'introduction centré. */
defineProps<{
  block: MainDescriptionBlock
}>()
</script>

<template>
  <section class="px-gutter pt-13.5 lg:px-edge lg:pt-27">
    <StrapiRichText
      :content="block.text"
      class="mx-auto max-w-mobile-text text-center text-lead-md lg:max-w-lead lg:text-lead"
    />
  </section>
</template>
