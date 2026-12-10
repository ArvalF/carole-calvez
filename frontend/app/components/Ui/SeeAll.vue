<script setup lang="ts">
import type { StrapiLink } from '#shared/types/strapi'

/** Lien « [ TOUT VOIR ↗ ] » vers une autre page du site (ABC Areal 10/15, capitales, 50 %). */
defineProps<{
  link: StrapiLink
}>()
</script>

<template>
  <UiSmartLink
    :to="link.url"
    class="inline-block font-sans text-link uppercase text-muted transition-colors hover:text-default"
  >
    [ {{ link.label }} <UiArrowUpRight /> ]
  </UiSmartLink>
</template>
