<script setup lang="ts">
import type { NavItem } from '#shared/types/global'

/**
 * Liens de navigation principale ; l'entrée « À propos » ouvre la modale au lieu d'une page.
 * Desktop : liens atténués, en noir au survol et lorsque la page (ou la modale) est ouverte.
 */
const props = withDefaults(defineProps<{
  items: NavItem[]
  /** `inline` : en-tête desktop — `stacked` : menu mobile numéroté */
  variant?: 'inline' | 'stacked'
}>(), {
  variant: 'inline',
})

const emit = defineEmits<{ navigate: [] }>()
const { open, isOpen } = useOverlay()
const aboutOpen = isOpen('about')
const localePath = useLocalePath()
const route = useRoute()

/** Entrée ouverte : modale À propos, page elle-même ou l'une de ses sous-pages (/projets/…) */
const isCurrent = (item: NavItem) => {
  if (item.action === 'about') return aboutOpen.value
  if (!item.url || isExternalUrl(item.url)) return false
  const path = localePath(item.url)
  return route.path === path || (item.url !== '/' && route.path.startsWith(`${path}/`))
}

const linkClass = (item: NavItem) => {
  if (props.variant !== 'inline') return undefined
  return ['transition-colors duration-300 hover:text-default', isCurrent(item) ? 'text-default' : 'text-nav']
}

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
        :class="linkClass(item)"
        @click="openAbout"
      >
        {{ item.label }}
      </button>
      <UiSmartLink
        v-else-if="item.url"
        :to="item.url"
        :class="linkClass(item)"
        @click="emit('navigate')"
      >
        {{ item.label }}
      </UiSmartLink>
    </li>
  </ul>
</template>
