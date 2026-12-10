<script setup lang="ts">
import type { ReferencesIndexBlock } from '#shared/types/blocks'

const localePath = useLocalePath()

/** Index des références : grands titres de projets centrés, année et sous-titre. */
defineProps<{
  block: ReferencesIndexBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="px-edge pt-25.5 text-center lg:pt-35"
  >
    <h2 class="mx-auto max-w-mobile-text text-body-tall max-lg:text-balance lg:max-w-none lg:text-body">
      {{ block.title }}
      <span class="block italic max-lg:hidden">{{ block.subtitle }}</span>
    </h2>

    <ul class="mt-11 flex flex-col gap-9.75 lg:mt-15 lg:gap-11">
      <li
        v-for="project in block.projects"
        :key="project.documentId"
      >
        <NuxtLink
          :to="localePath(`/projets/${project.slug}`)"
          class="group mx-auto block w-fit"
        >
          <span class="block font-display text-display-sm max-lg:text-balance transition-colors duration-300 group-hover:text-accent-project lg:text-display">
            {{ project.title }}
          </span>
          <span class="mt-3 block lg:mt-4.5">
            <span class="block font-sans text-meta">[ {{ project.year }} ]</span>
            <span
              v-if="project.subtitle"
              class="block text-body italic"
            >{{ project.subtitle }}</span>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <div
      v-if="block.link"
      class="mt-7.25 flex justify-center lg:mt-14.75"
    >
      <UiSeeAll :link="block.link" />
    </div>
  </section>
</template>
