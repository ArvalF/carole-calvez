<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** Markdown Strapi (HTML brut désactivé dans le parseur) */
  content: string | null | undefined
  /** Rendu sans paragraphes, pour un texte placé dans un élément existant */
  inline?: boolean
  tag?: string
}>(), {
  inline: false,
  tag: 'div',
})

const { $md, $mdInline } = useNuxtApp()
const html = computed(() => (props.inline ? $mdInline(props.content) : $md(props.content)))

/** markdown-it est configuré avec `html: false` : le contenu injecté est échappé */
const Rendered = () => h(props.tag, { class: 'rich-text', innerHTML: html.value })
</script>

<template>
  <Rendered />
</template>
