<script setup lang="ts">
import type { Conference } from '#shared/types/content'
import type { ConferencesPage } from '#shared/types/conferences'

const [{ data: pageData, error: pageError }, { data, error }] = await Promise.all([
  useStrapiSingle<ConferencesPage>('conferences-page', { populate: { seo: { populate: { shareImage: true } } } }),
  useStrapiCollection<Conference>('conferences', {
    fields: ['title', 'slug', 'kind', 'event', 'year', 'description'],
    populate: { figures: { populate: { image: true } } },
    sort: ['sortOrder:asc', 'year:desc'],
  }),
])

const fetchError = error.value ?? pageError.value
if (fetchError || !data.value || !pageData.value?.data) {
  throw createError({ statusCode: fetchError?.statusCode ?? 500, statusMessage: 'Conférences indisponibles', fatal: true })
}

const page = pageData.value.data
const conferences = computed(() => data.value?.data ?? [])
const indexItems = computed<PageIndexItem[]>(() => conferences.value.map(({ slug, title }) => ({ id: slug, label: title })))

useStrapiSeo(() => page.seo, { title: page.title })
</script>

<template>
  <div class="px-gutter pt-26.5 lg:pt-33.75 lg:pr-header lg:pl-conference">
    <PageIndex
      :title="page.title"
      :items="indexItems"
    />
    <h1 class="-mx-3.5 text-center text-body max-lg:text-balance lg:sr-only">
      {{ page.title }}
    </h1>

    <ol class="mt-12.5 border-b border-default lg:mt-0 lg:flex lg:flex-col lg:gap-y-27.5 lg:border-0">
      <li
        v-for="(conference, index) in conferences"
        :key="conference.documentId"
      >
        <ConferenceCard
          :conference="conference"
          :default-open="index === 0"
        />
      </li>
    </ol>
  </div>
</template>
