<script setup lang="ts">
import type { ProjectFact } from '#shared/types/project'

/** Fiches du projet (sujet d'étude, collaborateurs…) : colonne filetée sur desktop, accordéons sur mobile. */
defineProps<{
  facts: ProjectFact[]
}>()
</script>

<template>
  <ul class="px-gutter lg:px-0">
    <li
      v-for="fact in facts"
      :key="fact.id"
      class="border-default lg:border-t lg:pb-12.5 lg:last:pb-0"
    >
      <UiAccordionItem
        :default-open="fact.expanded"
        toggle-class="mt-1.75 mb-3"
      >
        <template #header>
          <ProjectDetailLabel
            :text="fact.label"
            class="mt-2.5 text-center lg:mt-1.25 lg:text-left"
          />
        </template>
        <StrapiRichText
          :content="fact.text"
          class="pt-4.5 pb-2.5 text-center text-body-lg lg:pt-2.5 lg:pb-0 lg:text-left lg:text-body"
        />
      </UiAccordionItem>
    </li>
  </ul>
</template>
