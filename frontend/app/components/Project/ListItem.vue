<script setup lang="ts">
import type { Project } from '#shared/types/content'

/**
 * Projet de l'index des réalisations : « [ I ] », filet, couverture puis
 * titre, « [ CATÉGORIE ] Client », extrait et lien « [ VOIR ↗ ] ».
 * Mobile : une colonne, la ligne de méta passe au-dessus du titre.
 */
const props = withDefaults(defineProps<{
  project: Project
  /** Rang dans la liste (à partir de 1) */
  index: number
  /** Ancre de section (index fixe) */
  anchor: string
  viewLabel: string
  /** `true` pour la première couverture (image LCP) */
  priority?: boolean
}>(), {
  priority: false,
})

const localePath = useLocalePath()
const to = computed(() => localePath(`/projets/${props.project.slug}`))
</script>

<template>
  <article
    :id="anchor"
    class="scroll-mt-22"
  >
    <p class="font-sans text-meta-lg lg:text-project-numeral">
      [ {{ toRoman(index) }} ]
    </p>
    <hr class="mt-1 border-default lg:mt-1.25">

    <div class="mt-2 flex flex-col lg:mt-4.25 lg:flex-row lg:items-start">
      <NuxtLink
        v-if="project.cover"
        :to="to"
        tabindex="-1"
        aria-hidden="true"
        class="block lg:w-project-cover lg:min-w-0 lg:shrink"
      >
        <StrapiImage
          :media="project.cover"
          format="large"
          sizes="(min-width: 64rem) 36.3125rem, 100vw"
          :priority="priority"
          class="h-auto w-full"
        />
      </NuxtLink>

      <div class="flex flex-col lg:ml-4.75 lg:min-w-project-text lg:flex-1">
        <h2 class="mt-2.75 font-display text-project-list-title-sm lg:mt-1 lg:text-project-title">
          <NuxtLink
            :to="to"
            class="transition-colors duration-300 hover:text-accent-project"
          >
            {{ project.title }}
          </NuxtLink>
        </h2>

        <ProjectListMeta
          :category="project.category"
          :client="project.client"
          class="mt-1.25 max-lg:order-first lg:-mt-0.5"
        />

        <StrapiRichText
          v-if="project.excerpt"
          :content="project.excerpt"
          class="mt-2.5 text-body-lg lg:mt-3 lg:max-w-project-text lg:text-body"
        />

        <p class="mt-2.5 font-sans text-caption lg:mt-9 lg:text-meta">
          <NuxtLink
            :to="to"
            class="text-muted transition-colors hover:text-default"
          >
            [ <span class="uppercase">{{ viewLabel }}</span> <UiArrowUpRight /> ]<span class="sr-only"> : {{ project.title }}</span>
          </NuxtLink>
        </p>
      </div>
    </div>
  </article>
</template>
