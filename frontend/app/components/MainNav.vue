<script setup lang="ts">
import type { NavItem } from '#shared/types/global'

/** Liens de navigation principale ; l'entrée « À propos » ouvre la modale au lieu d'une page. */
withDefaults(defineProps<{
  items: NavItem[]
  /** `inline` : en-tête desktop — `stacked` : menu mobile numéroté */
  variant?: 'inline' | 'stacked'
}>(), {
  variant: 'inline',
})

const emit = defineEmits<{ navigate: [] }>()
const { open } = useOverlay()

const openAbout = () => {
  emit('navigate')
  open('about')
}
</script>

<template>
  <ul :class="variant === 'inline' ? 'flex gap-nav text-body' : 'text-lead'">
    <li
      v-for="(item, index) in items"
      :key="item.id"
      :class="variant === 'stacked' ? 'flex items-baseline' : ''"
    >
      <UiNumeral
        v-if="variant === 'stacked'"
        :value="index + 1"
        size="lg"
        class="w-5.25 shrink-0"
      />
      <button
        v-if="item.action === 'about'"
        type="button"
        @click="openAbout"
      >
        {{ item.label }}
      </button>
      <UiSmartLink
        v-else-if="item.url"
        :to="item.url"
        @click="emit('navigate')"
      >
        {{ item.label }}
      </UiSmartLink>
    </li>
  </ul>
</template>
