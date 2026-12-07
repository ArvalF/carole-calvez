<script setup lang="ts">
import type { LaboratoryAxesBlock } from '#shared/types/laboratory'

/**
 * Axes de recherche : une colonne sur mobile, grille de 2 colonnes centrée sur desktop.
 * La petite image légendée occupe la case suivant le dernier axe (desktop) ou clôt la liste (mobile).
 */
defineProps<{
  block: LaboratoryAxesBlock
}>()
</script>

<template>
  <section class="pt-16 lg:px-edge lg:pt-0">
    <ol class="mx-auto grid max-w-mobile-text grid-cols-1 gap-y-7 lg:max-w-lab-grid lg:grid-cols-2 lg:gap-x-lab-col-gap lg:gap-y-11">
      <li
        v-for="(axis, index) in block.axes"
        :key="axis.id"
      >
        <article>
          <StrapiImage
            :media="axis.image"
            format="medium"
            sizes="(min-width: 64rem) 30rem, 21.875rem"
            :priority="index === 0"
            class="aspect-lab-axis-sm w-full object-cover lg:aspect-lab-axis"
          />
          <LaboratoryAxisTitle
            :index="index + 1"
            :title="axis.title"
            tag="h2"
            class="mt-1.5 lg:mt-1.75"
          />
          <StrapiRichText
            :content="axis.text"
            class="mt-4 text-body-lg lg:mt-4.25 lg:text-body"
          />
        </article>
      </li>
      <li
        v-if="block.figure"
        class="mt-14.5 lg:mt-0"
      >
        <UiFigure
          :figure="block.figure"
          format="small"
          sizes="(min-width: 64rem) 11.25rem, 10.75rem"
          image-class="aspect-lab-portrait-sm w-full object-cover lg:aspect-lab-portrait"
          class="mx-auto w-lab-portrait-sm lg:mx-0 lg:w-lab-portrait"
        />
      </li>
    </ol>
  </section>
</template>
