<script setup lang="ts">
/** Intitulé entre crochets en capitales ABC Areal : « [ CONTEXTE ] », « [ AUTRES RÉALISATIONS ] ». */
withDefaults(defineProps<{
  text: string
  tag?: string
}>(), {
  tag: 'h2',
})
</script>

<template>
  <component
    :is="tag"
    class="font-sans text-caption uppercase lg:text-project-label"
  >
    [ {{ text }} ]
  </component>
</template>
