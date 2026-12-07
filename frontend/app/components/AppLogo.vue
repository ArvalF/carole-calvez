<script setup lang="ts">
/** Logotype texte « Bureau Carole Calvez » (Swiss 721 Extended Bold 16px). */
defineProps<{
  name: string
}>()

const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath('/')"
    class="font-logo text-logo font-bold whitespace-nowrap"
  >
    {{ name }}
  </NuxtLink>
</template>
