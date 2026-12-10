<script setup lang="ts">
import type { TriptychBlock } from '#shared/types/blocks'

/** Triptyque : texte introductif et trois colonnes image + description (accordéon sur mobile). */
defineProps<{
  block: TriptychBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="pt-15 lg:px-edge lg:pt-42"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <div class="lg:mx-auto lg:max-w-content">
      <p class="mx-auto max-w-mobile-text px-gutter max-lg:box-content text-center text-body-lg lg:mx-0 lg:max-w-none lg:px-0 lg:text-left lg:text-body xl:whitespace-nowrap">
        {{ block.intro }}
      </p>

      <ol class="mx-auto mt-4.75 max-w-mobile-text border-b border-default pb-4.25 lg:mx-0 lg:border-0 lg:pb-0 lg:mt-3.25 lg:grid lg:max-w-triptych lg:grid-cols-3 lg:gap-x-triptych-gap">
        <li
          v-for="(column, index) in block.columns"
          :key="column.id"
          class="mt-4.25 first:mt-0 lg:mt-0"
        >
          <UiAccordionItem
            :default-open="index === 0"
            toggle-class="mt-2"
          >
            <template #header>
              <h3 class="mt-5 text-center text-body lg:mt-0 lg:text-label">
                {{ toRoman(index + 1) }}.<br class="max-lg:hidden"> {{ column.heading }}
              </h3>
            </template>
            <template #preview>
              <StrapiImage
                :media="column.image"
                format="small"
                sizes="(min-width: 64rem) 14.3rem, 13.4375rem"
                class="mx-auto mt-5 aspect-triptych w-triptych-image-sm lg:mt-1.25 lg:w-full"
              />
              <p class="mt-2.5 text-center text-meta tracking-label uppercase">
                {{ column.label }}
              </p>
            </template>
            <div class="mx-auto mt-1.5 max-w-85 text-body-lg lg:mt-3.5 lg:max-w-none lg:text-body">
              <p class="italic">
                {{ column.title }}
              </p>
              <p>{{ column.description }}</p>
              <p class="mt-lh underline">
                {{ column.partnersLabel }}
              </p>
              <p>{{ column.partners }}</p>
            </div>
          </UiAccordionItem>
        </li>
      </ol>
    </div>
  </section>
</template>
