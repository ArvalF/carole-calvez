<script setup lang="ts">
/**
 * Index de sections fixe en haut à gauche (desktop) : « I. Laboratoire de recherche… ».
 * Les sections déjà atteintes sont en noir, les suivantes atténuées (noires au survol).
 */
const props = defineProps<{
  items: PageIndexItem[]
  title?: string | null
}>()

const { t } = useI18n()
const { active } = useScrollSpy(() => props.items.map(item => item.id))
</script>

<template>
  <nav
    v-if="items.length"
    :aria-label="t('labels.sectionIndex')"
    class="fixed top-header-top left-header z-30 hidden text-body lg:block"
  >
    <p v-if="title">
      {{ title }}
    </p>
    <ol>
      <li
        v-for="(item, index) in items"
        :key="item.id"
        class="flex items-baseline transition-colors duration-300 has-[a:hover]:text-default"
        :class="index <= Math.max(active, 0) ? 'text-default' : 'text-dimmed'"
      >
        <UiNumeral
          :value="index + 1"
          class="w-4.5 shrink-0"
        />
        <a
          :href="`#${item.id}`"
          :aria-current="index === active ? 'location' : undefined"
        >
          {{ item.label }}
        </a>
      </li>
    </ol>
  </nav>
</template>
