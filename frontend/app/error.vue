<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const notFound = computed(() => props.error.statusCode === 404)
const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({ title: () => (notFound.value ? t('errors.notFoundTitle') : t('errors.errorTitle')) })
</script>

<template>
  <main class="flex min-h-svh flex-col items-center justify-center gap-6 px-gutter text-center">
    <NuxtLink
      :to="localePath('/')"
      class="font-logo text-logo font-bold"
    >
      Bureau Carole Calvez
    </NuxtLink>
    <h1 class="text-lead-md lg:text-lead">
      {{ notFound ? t('errors.notFound') : t('errors.generic') }}
    </h1>
    <p class="text-body">
      {{ error.statusMessage }}
    </p>
    <button
      type="button"
      class="font-sans text-link uppercase text-muted hover:text-default"
      @click="clearError({ redirect: localePath('/') })"
    >
      {{ t('errors.backHome') }}
    </button>
  </main>
</template>
