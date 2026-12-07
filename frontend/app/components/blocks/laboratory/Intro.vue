<script setup lang="ts">
import type { LaboratoryIntroBlock } from '#shared/types/laboratory'

/** Grande phrase d'introduction centrée (bloc de hauteur fixe comme sur la maquette : 140px en haut sur mobile, 450px centré sur desktop). */
defineProps<{
  block: LaboratoryIntroBlock
}>()
</script>

<template>
  <section class="px-gutter pt-30 lg:mt-14.5 lg:flex lg:min-h-lab-intro-h lg:items-center lg:px-edge lg:pt-0">
    <StrapiRichText
      :content="block.text"
      class="mx-auto min-h-lab-intro-h-sm max-w-mobile-text text-center text-lead-md lg:min-h-0 lg:max-w-lab-intro lg:text-lead"
    />
  </section>
</template>
