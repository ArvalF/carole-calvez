<script setup lang="ts">
/**
 * Élément dépliable sur mobile (filet + « + » / « × »), toujours déplié sur desktop.
 * Slots : `header` et `preview` toujours visibles, défaut = contenu repliable.
 */
const props = withDefaults(defineProps<{
  defaultOpen?: boolean
  /** Classes du bouton « + » (marges propres à chaque bloc) */
  toggleClass?: string
}>(), {
  defaultOpen: false,
  toggleClass: '',
})

const open = ref(props.defaultOpen)
const contentId = useId()
const { t } = useI18n()
</script>

<template>
  <div class="border-t border-default lg:border-0">
    <slot name="header" />
    <slot name="preview" />
    <div
      :id="contentId"
      :class="open ? '' : 'max-lg:hidden'"
    >
      <slot />
    </div>
    <div
      class="flex justify-center lg:hidden"
      :class="toggleClass"
    >
      <button
        type="button"
        :aria-expanded="open"
        :aria-controls="contentId"
        @click="open = !open"
      >
        <UiToggleIcon :open="open" />
        <span class="sr-only">{{ open ? t('labels.toggleClose') : t('labels.toggleOpen') }}</span>
      </button>
    </div>
  </div>
</template>
