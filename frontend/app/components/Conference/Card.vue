<script setup lang="ts">
import type { Conference } from '#shared/types/content'

/**
 * Conférence : « [ CONFÉRENCE ] Évènement 2026 », titre, description et galerie légendée.
 * Repliable sur mobile, toujours dépliée sur desktop. L'ancre `#slug` déplie la conférence visée.
 */
const props = withDefaults(defineProps<{
  conference: Conference
  defaultOpen?: boolean
}>(), {
  defaultOpen: false,
})

const route = useRoute()
const targeted = ref(false)
onMounted(() => {
  targeted.value = route.hash === `#${props.conference.slug}`
})
</script>

<template>
  <article
    :id="conference.slug"
    class="lg:scroll-mt-33.75"
    :aria-labelledby="`${conference.slug}-title`"
  >
    <UiAccordionItem
      :key="targeted ? 'targeted' : 'default'"
      :default-open="defaultOpen || targeted"
      toggle-class="pt-6 pb-4"
    >
      <template #header>
        <p class="pt-1.75 font-sans text-meta-lg lg:text-close lg:border-b lg:border-default lg:pt-0 lg:pb-1.25">
          <span class="inline-block min-w-25.5 uppercase lg:min-w-22.5">[ {{ conference.kind }} ]</span>
          <span class="inline-block lg:min-w-20.25">{{ conference.event }}<span class="lg:hidden">,</span></span>
          <span class="ml-1 lg:ml-0">{{ conference.year }}</span>
        </p>
        <h2
          :id="`${conference.slug}-title`"
          class="mt-1.25 text-title italic lg:mt-2.25 lg:max-w-conference-title"
        >
          {{ conference.title }}
        </h2>
      </template>

      <StrapiRichText
        :content="conference.description"
        class="mt-2.75 text-lead-md lg:mt-5.25 lg:text-title"
      />
      <ConferenceGallery
        :figures="conference.figures"
        class="mt-3.5 lg:mt-5"
      />
    </UiAccordionItem>
  </article>
</template>
