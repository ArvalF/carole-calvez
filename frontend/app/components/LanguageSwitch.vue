<script setup lang="ts">
/** Sélecteur de langue « Fr/En » : lien vers la même page dans l'autre langue. */
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const items = computed(() => locales.value.map(item => ({
  code: item.code,
  label: item.code.charAt(0).toUpperCase() + item.code.slice(1),
  name: item.name,
  to: switchLocalePath(item.code),
  current: item.code === locale.value,
})))
</script>

<template>
  <ul
    :aria-label="t('labels.languageSwitch')"
    class="flex"
  >
    <li
      v-for="(item, index) in items"
      :key="item.code"
    >
      <span
        v-if="index > 0"
        aria-hidden="true"
      >/</span>
      <span
        v-if="item.current"
        aria-current="true"
        :lang="item.code"
      >{{ item.label }}</span>
      <NuxtLink
        v-else
        :to="item.to"
        :lang="item.code"
        :hreflang="item.code"
        :aria-label="item.name"
        class="text-nav transition-colors duration-300 hover:text-default"
      >
        {{ item.label }}
      </NuxtLink>
    </li>
  </ul>
</template>
