<script setup lang="ts">
import type { NavItem } from '#shared/types/global'

/** Menu mobile : panneau blanc en haut d'écran avec la navigation numérotée. */
defineProps<{
  siteName: string
  items: NavItem[]
}>()

const { isOpen, close } = useOverlay()
const open = isOpen('menu')
const { t } = useI18n()
</script>

<template>
  <OverlayPanel
    :open="open"
    :label="t('labels.mainNavigation')"
    :site-name="siteName"
    @close="close"
  >
    <nav
      :aria-label="t('labels.mainNavigation')"
      class="mt-9.5 pl-1.25"
    >
      <MainNav
        :items="items"
        variant="stacked"
        @navigate="close"
      />
      <LanguageSwitch class="mt-9.5 text-lead" />
    </nav>
  </OverlayPanel>
</template>
