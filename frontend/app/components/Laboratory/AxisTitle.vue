<script setup lang="ts">
/**
 * Intitulé numéroté centré : chiffre romain sur sa propre ligne puis « [ TITRE ] ».
 * Même présentation que les intitulés du bloc projets de la home.
 */
withDefaults(defineProps<{
  index: number
  title: string
  tag?: 'h2' | 'h3' | 'h4'
}>(), {
  tag: 'h3',
})
</script>

<template>
  <component
    :is="tag"
    class="mx-auto text-center text-body-tall whitespace-pre-line uppercase lg:text-kicker"
  >
    <span class="block">{{ toRoman(index) }}</span>{{ title }}
  </component>
</template>
