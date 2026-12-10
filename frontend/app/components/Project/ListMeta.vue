<script setup lang="ts">
/** Ligne de méta d'un projet : « [ CRÉATION DE PARFUM ]  Musée d'Histoire Naturelle » (ABC Areal 10/18). */
defineProps<{
  category: string | null
  client: string | null
}>()
</script>

<template>
  <p
    v-if="category || client"
    class="font-sans text-meta-lg lg:text-meta"
  >
    <span
      v-if="category"
      class="uppercase"
    >[ {{ category }} ]</span>
    <span
      v-if="category && client"
      class="inline-block w-2"
      aria-hidden="true"
    />
    <span v-if="client">{{ client }}</span>
  </p>
</template>
