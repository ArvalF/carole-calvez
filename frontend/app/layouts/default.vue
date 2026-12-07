<script setup lang="ts">
/** Gabarit commun : en-tête fixe, contenu, pied de page et modales (À propos, menu, annonce). */
const { data, error } = await useGlobal()
const global = computed(() => data.value?.data ?? null)

if (error.value) {
  throw createError({ statusCode: 503, statusMessage: 'Le contenu du site est momentanément indisponible.', fatal: true })
}
</script>

<template>
  <div
    v-if="global"
    class="flex min-h-svh flex-col"
  >
    <AppHeader :global="global" />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter :global="global" />

    <AboutModal :site-name="global.siteName" />
    <MobileMenu
      :site-name="global.siteName"
      :items="global.navigation"
    />
    <AnnouncementPopup :site-name="global.siteName" />
  </div>
</template>
