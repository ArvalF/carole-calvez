<script setup lang="ts">
import type { Global } from '#shared/types/global'

/** En-tête (défile avec la page) : logo centré ; navigation à droite (desktop) ou bouton menu (mobile). */
defineProps<{
  global: Global
}>()

const { open, isOpen } = useOverlay()
const menuOpen = isOpen('menu')
const { t } = useI18n()
</script>

<template>
  <header class="pointer-events-none absolute inset-x-0 top-0 z-30 px-header pt-header-top-sm lg:pt-header-top">
    <div class="relative flex items-start justify-end">
      <button
        type="button"
        class="pointer-events-auto absolute top-1 left-0 lg:hidden"
        :aria-label="t('labels.openMenu')"
        :aria-expanded="menuOpen"
        aria-haspopup="dialog"
        @click="open('menu')"
      >
        <svg
          width="17"
          height="13.3867"
          viewBox="0 0 17 13.3867"
          fill="none"
          aria-hidden="true"
        >
          <line
            y1="0.75"
            x2="17"
            y2="0.75"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <line
            y1="6.69336"
            x2="17"
            y2="6.69336"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <line
            y1="12.6367"
            x2="17"
            y2="12.6367"
            stroke="currentColor"
            stroke-width="1.5"
          />
        </svg>
      </button>

      <AppLogo
        :name="global.siteName"
        class="pointer-events-auto absolute left-1/2 -translate-x-1/2"
      />

      <nav
        :aria-label="t('labels.mainNavigation')"
        class="pointer-events-auto hidden items-start gap-nav text-body lg:flex"
      >
        <MainNav :items="global.navigation" />
        <LanguageSwitch v-if="global.languageSwitchLabel" />
      </nav>
    </div>
  </header>
</template>
