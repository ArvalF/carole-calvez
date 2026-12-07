<script setup lang="ts">
import type { Figure } from '#shared/types/content'

/** Galerie d'images légendées : 2 colonnes sur mobile (une image seule en pleine largeur), 4 sur desktop. */
defineProps<{
  figures: Figure[]
}>()
</script>

<template>
  <ul
    v-if="figures.length"
    class="grid grid-cols-2 gap-x-1.25 gap-y-7.5 lg:max-w-conference-gallery lg:grid-cols-4 lg:gap-x-3 lg:gap-y-4.25"
  >
    <li
      v-for="(figure, index) in figures"
      :key="figure.id"
      :class="figures.length === 1 ? 'max-lg:col-span-2' : ''"
    >
      <UiFigure
        :figure="figure"
        :index="index + 1"
        format="medium"
        :sizes="figures.length === 1 ? '(min-width: 64rem) 179px, 100vw' : '(min-width: 64rem) 179px, 50vw'"
        image-class="aspect-conference-sm w-full lg:aspect-conference"
        caption-class="leading-conference-caption lg:mt-1"
      />
    </li>
  </ul>
</template>
