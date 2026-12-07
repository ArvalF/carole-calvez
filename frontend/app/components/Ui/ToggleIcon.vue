<script setup lang="ts">
/** « + » des accordéons mobiles, pivoté en « × » lorsque l'élément est ouvert. */
defineProps<{
  open: boolean
}>()
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-block text-toggle transition-transform duration-300 ease-soft"
    :class="open ? 'rotate-45' : 'rotate-0'"
  >+</span>
</template>
