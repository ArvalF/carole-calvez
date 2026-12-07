<script setup lang="ts">
/** Lien interne (`<NuxtLink>`) ou externe (nouvel onglet signalé aux lecteurs d'écran). */
const props = defineProps<{
  to: string
}>()

const localePath = useLocalePath()
const { t } = useI18n()
const external = computed(() => isExternalUrl(props.to) && !props.to.startsWith('mailto:') && !props.to.startsWith('tel:'))
</script>

<template>
  <a
    v-if="external"
    :href="to"
    target="_blank"
    rel="noopener noreferrer"
  ><slot /><span class="sr-only"> {{ t('labels.newTab') }}</span></a>
  <a
    v-else-if="isExternalUrl(to)"
    :href="to"
  ><slot /></a>
  <NuxtLink
    v-else
    :to="localePath(to)"
  >
    <slot />
  </NuxtLink>
</template>
