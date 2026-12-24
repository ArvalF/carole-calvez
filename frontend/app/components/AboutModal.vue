<script setup lang="ts">
import type { About } from '#shared/types/global'

/** Modale « À propos » : ouverte depuis la navigation, fixe à l'écran (ce n'est pas une page). */
defineProps<{
  siteName: string
}>()

const { isOpen, close } = useOverlay()
const open = isOpen('about')
const { resolveUrl } = useStrapiMedia()
const { t } = useI18n()

const { data, status, execute } = useStrapiSingle<About>('about', {
  populate: { cv: true, contactLines: true, latestProjects: { fields: ['title', 'slug'] }, lists: { populate: { entries: true } } },
}, { server: false, lazy: true, immediate: false })

watch(open, (value) => {
  if (value && status.value === 'idle') execute()
})

const about = computed(() => data.value?.data ?? null)
const projectEntries = computed(() => about.value?.latestProjects.map(project => ({
  id: project.documentId,
  text: `[${project.title}](/projets/${project.slug})`,
})) ?? [])
</script>

<template>
  <OverlayPanel
    :open="open"
    :label="t('labels.about')"
    :site-name="siteName"
    height="full"
    @close="close"
  >
    <div
      v-if="about"
      class="mt-5.75 max-lg:pl-2 lg:pb-3.5"
    >
      <p class="text-body-lg lg:text-lead-sm">
        {{ about.intro }}
        <a
          v-if="about.cv"
          :href="resolveUrl(about.cv.url)"
          class="mt-5.75 block w-fit font-sans text-input text-muted transition-colors hover:text-default"
          download
        >{{ about.cvLabel }}</a>
      </p>

      <div class="mt-7.5 flex flex-col gap-4.5 lg:flex-row lg:gap-0">
        <UiNumberedList
          :title="about.latestProjectsTitle"
          :entries="projectEntries"
          class="lg:w-55 lg:shrink-0"
        />
        <section class="order-first lg:order-none">
          <h2 class="text-input">
            {{ about.contactTitle }}
          </h2>
          <StrapiRichText
            v-for="line in about.contactLines"
            :key="line.id"
            :content="line.text"
            inline
            tag="p"
            class="text-list-sm lg:text-list"
          />
        </section>
      </div>

      <div class="mt-4.5 flex flex-col gap-4.5">
        <UiNumberedList
          v-for="list in about.lists"
          :key="list.id"
          :title="list.title"
          :entries="list.entries"
        />
      </div>
    </div>
    <p
      v-else-if="status === 'error'"
      class="mt-5.75 text-lead-sm"
    >
      Contenu indisponible pour le moment.
    </p>
    <div
      v-else
      class="mt-5.75 min-h-40"
      aria-busy="true"
    />
  </OverlayPanel>
</template>
