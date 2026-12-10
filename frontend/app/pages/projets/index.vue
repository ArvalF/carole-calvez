<script setup lang="ts">
import type { Project } from '#shared/types/content'
import type { ProjectsPage } from '#shared/types/projects-page'

/** Index des réalisations : tous les projets, index fixe en haut à gauche (desktop). */
const [{ data: pageData, error: pageError }, { data, error }] = await Promise.all([
  useStrapiSingle<ProjectsPage>('projects-page', { populate: { seo: { populate: { shareImage: true } } } }),
  useStrapiCollection<Project>('projects', {
    fields: ['title', 'slug', 'category', 'client', 'excerpt'],
    populate: { cover: true },
    sort: ['sortOrder:asc', 'year:desc'],
  }),
])

const fetchError = error.value ?? pageError.value
if (fetchError || !pageData.value?.data) {
  throw createError({ statusCode: fetchError?.statusCode ?? 500, statusMessage: 'Réalisations indisponibles', fatal: true })
}

const page = pageData.value.data

const projects = computed(() => data.value?.data ?? [])

const items = computed(() => projects.value.map((project, index) => ({
  project,
  index: index + 1,
  anchor: sectionId('projet', project.documentId),
})))

const indexItems = computed<PageIndexItem[]>(() => items.value.map(item => ({ id: item.anchor, label: item.project.title })))

useStrapiSeo(() => page.seo, { title: page.title })
</script>

<template>
  <div class="pt-26.5 lg:pt-34">
    <PageIndex
      :title="page.indexTitle"
      :items="indexItems"
    />

    <h1 class="px-edge text-center text-body-tall max-lg:text-balance lg:sr-only">
      {{ page.title }}
      <span
        v-if="page.subtitle"
        class="block"
      >{{ page.subtitle }}</span>
    </h1>

    <ol class="mt-10.75 flex flex-col gap-section-xs px-gutter lg:mt-0 lg:mr-header lg:ml-auto lg:w-7/9 lg:gap-35.25 lg:px-0">
      <li
        v-for="item in items"
        :key="item.project.documentId"
      >
        <ProjectListItem
          :project="item.project"
          :index="item.index"
          :anchor="item.anchor"
          :view-label="page.viewLabel"
          :priority="item.index === 1"
        />
      </li>
    </ol>
  </div>
</template>
