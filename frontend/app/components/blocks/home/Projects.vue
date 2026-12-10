<script setup lang="ts">
import type { ProjectsBlock } from '#shared/types/blocks'

/**
 * Bloc projets : texte introductif, liste numérotée (accordéon sur mobile), lien et image finale.
 * Sur mobile l'image passe en tête de bloc.
 */
defineProps<{
  block: ProjectsBlock
}>()
</script>

<template>
  <section
    :id="blockAnchor(block)"
    class="flex flex-col pt-13.25 lg:px-edge lg:pt-18.25"
  >
    <h2
      v-if="block.navTitle"
      class="sr-only"
    >
      {{ block.navTitle }}
    </h2>
    <div class="flex flex-col lg:mx-auto lg:w-full lg:max-w-content lg:pl-column-offset">
      <p class="mx-auto mt-17.5 max-w-mobile-text px-gutter max-lg:box-content text-center text-body-lg lg:mx-0 lg:mt-0 lg:max-w-none lg:px-0 lg:text-left lg:text-body">
        {{ block.intro }}
      </p>

      <ol class="mx-auto mt-5 w-full max-w-mobile-text lg:mx-0 lg:mt-3.75 lg:max-w-column-text">
        <li
          v-for="(item, index) in block.items"
          :key="item.id"
          class="lg:mt-3.75 lg:first:mt-0"
        >
          <UiAccordionItem
            :default-open="index === 0"
            toggle-class="mt-2 mb-2.5"
          >
            <template #header>
              <h3 class="mx-auto mt-2 text-center text-body-tall lg:mt-0 lg:ml-0 lg:w-kicker lg:text-kicker">
                <span class="block">{{ toRoman(index + 1) }}</span>
                <span class="whitespace-pre-line">{{ item.title }}</span>
              </h3>
            </template>
            <StrapiRichText
              :content="item.text"
              class="mt-1.75 text-body-lg lg:mt-2.5 lg:text-body"
            />
          </UiAccordionItem>
        </li>
      </ol>

      <div class="mx-auto w-full max-w-mobile-text border-t border-default flex justify-center pt-4.75 lg:mx-0 lg:mt-7.5 lg:max-w-none lg:justify-start lg:border-0 lg:pt-0">
        <UiSeeAll
          v-if="block.link"
          :link="block.link"
        />
      </div>

      <UiFigure
        v-if="block.figure"
        :figure="block.figure"
        sizes="(min-width: 64rem) 36.5625rem, 100vw"
        image-class="aspect-projects w-full"
        class="order-first px-edge lg:order-none lg:mt-1.75 lg:w-column lg:px-0"
      />
    </div>
  </section>
</template>
