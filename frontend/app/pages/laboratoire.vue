<script setup lang="ts">
import type { Laboratory } from '#shared/types/laboratory'

const { data, error } = await useStrapiSingle<Laboratory>('laboratory', {
  populate: {
    seo: { populate: { shareImage: true } },
    blocks: {
      on: {
        'laboratory.intro': true,
        'laboratory.axes': { populate: { axes: { populate: { image: true } }, figure: { populate: { image: true } } } },
      },
    },
    relatedProjects: { fields: ['title', 'slug', 'year'], populate: { cover: true } },
  },
})

if (error.value || !data.value?.data) {
  throw createError({ statusCode: error.value?.statusCode ?? 404, statusMessage: 'Page laboratoire indisponible', fatal: true })
}

const laboratory = computed(() => data.value?.data ?? null)

useStrapiSeo(() => laboratory.value?.seo, () => ({ title: laboratory.value?.title ?? 'Le laboratoire' }))
</script>

<template>
  <div v-if="laboratory">
    <h1 class="sr-only">
      {{ laboratory.title }}
    </h1>
    <StrapiBlocks
      :blocks="laboratory.blocks"
      :registry="laboratoryBlockRegistry"
    />
    <ProjectRelatedStrip
      v-if="laboratory.relatedProjects.length"
      :title="laboratory.relatedTitle"
      :projects="laboratory.relatedProjects"
      class="pt-22.25 lg:pt-38"
    />
  </div>
</template>
