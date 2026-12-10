<script setup lang="ts">
import type { ProjectDetail } from '#shared/types/project'

const route = useRoute()

const { item: project } = await useStrapiBySlug<ProjectDetail>('projects', String(route.params.slug), {
  populate: {
    seo: { populate: { shareImage: true } },
    blocks: {
      on: {
        'project.cover': { populate: { image: true } },
        'project.overview': {
          populate: {
            figures: { populate: { image: true } },
            creations: { populate: { notes: true } },
            facts: true,
          },
        },
        'project.image': { populate: { figure: { populate: { image: true } } } },
        'project.image-pair': { populate: { items: { populate: { figure: { populate: { image: true } } } } } },
      },
    },
    relatedProjects: { fields: ['title', 'slug'], populate: { cover: true } },
  },
})

useStrapiSeo(() => project.value?.seo, () => ({
  title: project.value?.title ?? '',
  description: project.value?.excerpt?.replace(/[*_]/g, '') ?? undefined,
}))
</script>

<template>
  <article v-if="project">
    <header class="px-edge pt-project-top-sm text-center lg:pt-project-top">
      <h1 class="mx-auto max-w-78 font-display text-project-title-sm lg:max-w-none lg:text-display">
        {{ project.title }}
      </h1>
      <p class="mt-15 font-sans text-caption lg:mt-4.5 lg:text-meta">
        <span
          v-if="project.category || project.client"
          class="block"
        >
          <span
            v-if="project.category"
            class="uppercase"
          >[ {{ project.category }} ]</span>
          {{ project.client }}
        </span>
        <span class="block">{{ project.year }}</span>
      </p>
    </header>

    <StrapiBlocks
      :blocks="project.blocks"
      :registry="projectBlockRegistry"
    />

    <ProjectRelatedStrip
      :title="project.relatedTitle"
      :projects="project.relatedProjects"
      class="pt-29 lg:pt-related-top"
    />
  </article>
</template>
