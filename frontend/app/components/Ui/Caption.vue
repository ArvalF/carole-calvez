<script setup lang="ts">
/** Légende d'image : « I. Légende de l'image… » (Garamond italique 12/18, chiffre Areal 8px). */
withDefaults(defineProps<{
  text: string
  index?: number
}>(), {
  index: 1,
})
</script>

<template>
  <figcaption class="text-caption italic">
    <UiNumeral :value="index" /> {{ text }}
  </figcaption>
</template>
