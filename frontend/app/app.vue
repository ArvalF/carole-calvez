<script setup lang="ts">
/** `lang` du document et liens alternatifs (hreflang) selon la langue courante */
const head = useLocaleHead()
useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs.lang },
  link: head.value.link,
  meta: head.value.meta,
}))
</script>

<template>
  <NuxtLayout>
    <!-- Clé par chemin : `/` et `/en` remontent la page (contenu rechargé dans la langue) ; le hash (#section) n'en change pas -->
    <NuxtPage :page-key="route => route.path" />
  </NuxtLayout>
</template>
