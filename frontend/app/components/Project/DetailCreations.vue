<script setup lang="ts">
import type { ProjectCreation } from '#shared/types/project'

/** Réalisations olfactives : colonnes numérotées sous un filet (desktop), accordéon empilé (mobile). */
defineProps<{
  label: string | null
  creations: ProjectCreation[]
}>()
</script>

<template>
  <div class="mx-gutter border-b border-default lg:mx-0 lg:border-0">
    <UiAccordionItem
      default-open
      toggle-class="mt-5 mb-2.5"
    >
      <template #header>
        <ProjectDetailLabel
          v-if="label"
          :text="label"
          class="mt-2.5 text-center lg:mt-0 lg:text-left"
        />
      </template>
      <ol class="mt-7.5 lg:mt-1 lg:flex lg:w-fit lg:gap-5 lg:border-t lg:border-default">
        <li
          v-for="(creation, index) in creations"
          :key="creation.id"
          class="text-center text-body lg:w-project-creation lg:pt-3.5"
        >
          <span
            v-if="index > 0"
            aria-hidden="true"
            class="mx-auto my-5 block w-2.75 border-t border-default lg:hidden"
          />
          <span class="block font-sans text-meta tracking-label lg:text-numeral lg:tracking-normal">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3 class="uppercase lg:mt-2">
            {{ creation.name }}
          </h3>
          <div
            v-for="note in creation.notes"
            :key="note.id"
            class="mt-lh"
          >
            <p
              v-if="note.label"
              class="font-sans text-meta tracking-label uppercase lg:text-numeral"
            >
              {{ note.label }}
            </p>
            <p class="mx-auto max-w-30 whitespace-pre-line italic">
              {{ note.text }}
            </p>
          </div>
        </li>
      </ol>
    </UiAccordionItem>
  </div>
</template>
