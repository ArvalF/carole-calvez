<script setup lang="ts">
import type { HomePage } from '#shared/types/home'

const { data, error } = await useStrapiSingle<HomePage>('home-page', {
  populate: {
    seo: { populate: { shareImage: true } },
    blocks: {
      on: {
        'home.hero': { populate: { duos: { populate: { left: true, right: true } } } },
        'home.main-description': true,
        'home.projects': { populate: { items: true, link: true, figure: { populate: { image: true } } } },
        'home.image-caption': { populate: { figure: { populate: { image: true } } } },
        'home.triptych': { populate: { columns: { populate: { image: true } } } },
        'home.image-text': { populate: { figure: { populate: { image: true } } } },
        'home.central-images': { populate: { figures: { populate: { image: true } } } },
        'project.image-pair': { populate: { items: { populate: { figure: { populate: { image: true } } } } } },
        'home.references-index': { populate: { link: true, projects: { fields: ['title', 'slug', 'year', 'subtitle'] } } },
        'home.small-image': { populate: { figure: { populate: { image: true } } } },
        'home.interventions-index': { populate: { link: true, conferences: { fields: ['title', 'slug', 'event', 'year'] } } },
      },
    },
  },
})

if (error.value || !data.value?.data) {
  throw createError({ statusCode: error.value?.statusCode ?? 404, statusMessage: 'Page d’accueil indisponible', fatal: true })
}

const home = computed(() => data.value?.data ?? null)

const indexItems = computed<PageIndexItem[]>(() => (home.value?.blocks ?? [])
  .filter(block => 'navTitle' in block && block.navTitle)
  .map(block => ({ id: blockAnchor(block), label: 'navTitle' in block ? block.navTitle ?? '' : '' })))

const { t } = useI18n()
useStrapiSeo(() => home.value?.seo, () => ({ title: t('pages.home') }))
</script>

<template>
  <div v-if="home">
    <PageIndex :items="indexItems" />
    <StrapiBlocks
      :blocks="home.blocks"
      :registry="homeBlockRegistry"
    />
  </div>
</template>
