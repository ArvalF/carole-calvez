<script setup lang="ts">
import type { Global } from '#shared/types/global'

/** Pied de page : signature, réseaux, inscription newsletter et crédits. */
defineProps<{
  global: Global
}>()
</script>

<template>
  <footer class="mt-footer-top-sm px-footer-x-sm pb-8 text-center lg:mt-footer-top lg:px-edge lg:pb-edge lg:text-left">
    <div class="flex flex-col lg:flex-row lg:items-end">
      <p class="text-body lg:w-74.75 lg:shrink-0 lg:text-footer">
        <span class="uppercase">{{ global.siteName }}</span><br>
        {{ global.tagline }}
      </p>

      <ul class="mt-4.5 text-body lg:mt-0 lg:flex lg:gap-social lg:text-footer">
        <li
          v-for="link in global.socialLinks"
          :key="link.id"
        >
          <UiSmartLink :to="link.url">
            {{ link.label }}
          </UiSmartLink>
        </li>
      </ul>

      <div class="mt-8 text-body lg:mt-0 lg:ml-auto lg:w-footer-form">
        <p>
          {{ global.contactTitle }}<br>
          {{ global.contactSubtitle }}
        </p>
        <NewsletterForm
          :placeholder="global.newsletterPlaceholder"
          :button-label="global.newsletterButtonLabel"
          class="mt-5 text-left lg:mt-3.5"
        />
      </div>
    </div>

    <ul class="mt-6.5 text-left text-footer text-faint lg:flex lg:gap-credits">
      <li
        v-for="(credit, index) in global.credits"
        :key="credit.id"
      >
        <UiNumeral :value="index + 1" /> {{ credit.role }} {{ credit.name }}
      </li>
    </ul>
  </footer>
</template>
