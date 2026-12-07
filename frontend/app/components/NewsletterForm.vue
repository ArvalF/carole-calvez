<script setup lang="ts">
/** Inscription newsletter : soumise à la route serveur validée `/api/newsletter`. */
defineProps<{
  placeholder: string
  buttonLabel: string
}>()

const { t } = useI18n()
const email = ref('')
const website = ref('')
const state = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
const inputId = useId()
const messageId = useId()

const submit = async () => {
  state.value = 'pending'
  try {
    await $fetch('/api/newsletter', { method: 'POST', body: { email: email.value, website: website.value } })
    state.value = 'success'
    email.value = ''
  }
  catch {
    state.value = 'error'
  }
}
</script>

<template>
  <form
    class="font-sans text-input"
    novalidate
    @submit.prevent="submit"
  >
    <div class="flex items-baseline justify-between gap-4 border-b border-default pb-1">
      <label
        :for="inputId"
        class="sr-only"
      >{{ t('labels.newsletterEmail') }}</label>
      <input
        :id="inputId"
        v-model="email"
        type="email"
        name="email"
        required
        autocomplete="email"
        :placeholder="placeholder"
        :aria-describedby="state === 'idle' ? undefined : messageId"
        :aria-invalid="state === 'error'"
        class="min-w-0 flex-1 bg-transparent placeholder:text-muted focus:outline-none"
      >
      <input
        v-model="website"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
        class="hidden"
      >
      <button
        type="submit"
        :disabled="state === 'pending'"
        class="shrink-0 text-right"
      >
        {{ buttonLabel }}
      </button>
    </div>
    <p
      v-if="state === 'success' || state === 'error'"
      :id="messageId"
      role="status"
      class="mt-1 text-muted"
    >
      {{ state === 'success' ? t('labels.newsletterSuccess') : t('labels.newsletterError') }}
    </p>
  </form>
</template>
