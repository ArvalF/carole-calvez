<script setup lang="ts">
import type { ProjectCard } from '#shared/types/project'

const localePath = useLocalePath()

/**
 * Bande « [ AUTRES RÉALISATIONS ] » : vignettes de projets liés.
 * Desktop : rangée de vignettes, titre au survol. Mobile : défilement horizontal, titre sous l'image.
 * L'espacement au-dessus est fourni par la page.
 */
defineProps<{
  title: string | null
  projects: ProjectCard[]
}>()

const headingId = useId()
</script>

<template>
  <section
    v-if="projects.length"
    :aria-labelledby="title ? headingId : undefined"
  >
    <ProjectDetailLabel
      v-if="title"
      :id="headingId"
      :text="title"
      class="px-gutter lg:px-edge"
    />
    <ul class="mt-1 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-edge scrollbar-none px-edge lg:gap-related-gap lg:overflow-visible">
      <li
        v-for="project in projects"
        :key="project.documentId"
        class="w-related-card-sm shrink-0 snap-start lg:w-related-card"
      >
        <NuxtLink
          :to="localePath(`/projets/${project.slug}`)"
          class="group relative block"
        >
          <StrapiImage
            :media="project.cover"
            alt=""
            format="small"
            sizes="(min-width: 64rem) 17.5rem, 19.625rem"
            class="aspect-related-card w-full"
          />
          <span class="mt-3 block pl-4.25 text-lead-md lg:pl-0 lg:font-display transition-opacity duration-300 ease-soft lg:absolute lg:inset-x-0 lg:top-4.75 lg:mt-0 lg:px-2 lg:text-center lg:hyphens-auto lg:break-words lg:text-card-title lg:text-blush lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
            {{ project.title }}
          </span>
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
