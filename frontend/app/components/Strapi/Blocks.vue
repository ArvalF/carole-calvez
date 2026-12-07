<script setup lang="ts">
import type { Component } from 'vue'
import type { StrapiBlockBase } from '#shared/types/strapi'

const props = defineProps<{
  blocks: StrapiBlockBase[]
  registry: Record<string, Component>
}>()

const known = computed(() => props.blocks.filter((block) => {
  const isKnown = block.__component in props.registry
  if (!isKnown && import.meta.dev) console.warn(`[StrapiBlocks] composant non géré : ${block.__component}`)
  return isKnown
}))
</script>

<template>
  <component
    :is="registry[block.__component]"
    v-for="block in known"
    :key="`${block.__component}-${block.id}`"
    :block="block"
  />
</template>
