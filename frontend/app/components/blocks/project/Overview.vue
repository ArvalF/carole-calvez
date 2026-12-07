<script setup lang="ts">
import type { ProjectOverviewBlock } from '#shared/types/project'

/**
 * Présentation du projet. Desktop : contexte, images et réalisations à gauche, fiches à droite.
 * Mobile : contexte, images, fiches puis réalisations (accordéons).
 */
defineProps<{
  block: ProjectOverviewBlock
}>()
</script>

<template>
  <section class="pt-13.5 pb-10 lg:grid lg:grid-project-overview lg:px-edge lg:pt-12 lg:pb-0">
    <div class="px-gutter text-center lg:col-start-1 lg:px-0 lg:text-left">
      <ProjectDetailLabel :text="block.contextLabel" />
      <StrapiRichText
        :content="block.context"
        class="mt-6 text-project-lead-sm lg:mt-0 lg:max-w-project-context lg:text-project-lead"
      />
    </div>

    <div
      v-if="block.figures.length"
      class="mt-15 flex flex-col gap-5 px-edge lg:col-start-1 lg:mt-9 lg:flex-row lg:px-0"
    >
      <UiFigure
        v-for="(figure, index) in block.figures"
        :key="figure.id"
        :figure="figure"
        :index="index + 1"
        format="medium"
        sizes="(min-width: 64rem) 17.5rem, 100vw"
        image-class="aspect-project-figure-sm w-full lg:aspect-project-figure"
        class="lg:w-project-figure"
      />
    </div>

    <ProjectDetailFacts
      v-if="block.facts.length"
      :facts="block.facts"
      class="mt-25.5 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-4.5"
    />

    <ProjectDetailCreations
      v-if="block.creations.length"
      :label="block.creationsLabel"
      :creations="block.creations"
      class="lg:col-start-1 lg:mt-15"
    />
  </section>
</template>
