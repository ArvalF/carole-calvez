<script setup lang="ts">
/** Liste titrée « [ TITRE ] » dont les entrées sont numérotées en chiffres romains (modale À propos). */
defineProps<{
  title: string
  /** Entrées en markdown inline */
  entries: { id: number | string, text: string }[]
}>()
</script>

<template>
  <section>
    <h2 class="text-input">
      {{ title }}
    </h2>
    <ol class="text-list-sm lg:text-list">
      <li
        v-for="(entry, index) in entries"
        :key="entry.id"
        class="flex items-baseline"
      >
        <UiNumeral
          :value="index + 1"
          class="w-numeral shrink-0"
        />
        <StrapiRichText
          :content="entry.text"
          inline
          tag="span"
        />
      </li>
    </ol>
  </section>
</template>
