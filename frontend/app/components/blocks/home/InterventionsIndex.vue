<script setup lang="ts">
import type { InterventionsIndexBlock } from '#shared/types/blocks'

/** Index des interventions : grille de conférences (évènement, année, titre). */
defineProps<{
  block: InterventionsIndexBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="px-footer-x-sm pt-30 lg:pt-33 lg:pr-edge lg:pl-content"
  >
    <h2 class="mx-auto max-w-mobile-text text-center text-body-tall max-lg:text-balance lg:mx-0 lg:max-w-none lg:text-left lg:text-body">
      {{ block.title }}
      <span class="block italic max-lg:hidden">{{ block.subtitle }}</span>
    </h2>

    <ul class="mt-10.5 flex flex-col gap-8 lg:mt-19.25 lg:grid lg:max-w-interventions lg:grid-cols-4 lg:gap-x-intervention-gap lg:gap-y-7.25">
      <li
        v-for="conference in block.conferences"
        :key="conference.documentId"
      >
        <NuxtLink
          :to="`/conferences#${conference.slug}`"
          class="group block transition-colors duration-300 hover:text-accent-talk"
        >
          <span class="block font-sans text-meta">[ {{ conference.event }}, {{ conference.year }} ]</span>
          <span
            class="mt-1.5 block w-rule-sm border-t border-default transition-colors duration-300 group-hover:border-accent-talk lg:mt-1 lg:w-rule"
            aria-hidden="true"
          />
          <span class="mt-1.75 -mr-5.25 block max-w-mobile-card text-title italic lg:mt-3.5 lg:mr-0 lg:max-w-none">
            {{ conference.title }}
          </span>
        </NuxtLink>
      </li>
    </ul>

    <div
      v-if="block.link"
      class="mt-12.75 flex justify-center lg:mt-11.75 lg:justify-start"
    >
      <UiSeeAll :link="block.link" />
    </div>
  </section>
</template>
