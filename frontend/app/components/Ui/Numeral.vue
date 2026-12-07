<script setup lang="ts">
/** Chiffre romain en ABC Areal (« I. », « II. »…) placé devant les légendes, listes et crédits. */
withDefaults(defineProps<{
  value: number
  /** `sm` : 8px (légendes, listes) — `lg` : 12px (menu mobile) */
  size?: 'sm' | 'lg'
  dot?: boolean
}>(), {
  size: 'sm',
  dot: true,
})
</script>

<template>
  <span
    class="font-sans leading-none not-italic"
    :class="size === 'lg' ? 'text-numeral-lg' : 'text-numeral'"
  >{{ toRoman(value) }}{{ dot ? '.' : '' }}</span>
</template>
