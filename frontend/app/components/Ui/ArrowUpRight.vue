<script setup lang="ts">
/**
 * Flèche « ↗ » en SVG : le caractère Unicode est rendu en emoji sur Safari iOS.
 * Hérite de la couleur (currentColor) et de la taille de police du parent.
 */
</script>

<template>
  <svg
    class="inline-block size-[0.7em] align-baseline"
    viewBox="0 0 10 10"
    fill="none"
    stroke="currentColor"
    stroke-width="1.2"
    stroke-linecap="square"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M2 8 8 2M3.5 2H8v4.5" />
  </svg>
</template>
