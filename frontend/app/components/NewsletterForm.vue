<script setup lang="ts">
/** Inscription newsletter : soumise à la route serveur validée `/api/newsletter`. */
defineProps<{
  placeholder: string
  buttonLabel: string
}>()

const { t } = useI18n()
const email = ref('')
const website = ref('')
const state = ref<'idle' | 'pending' | 'success' | 'invalid' | 'unavailable'>('idle')
const inputId = useId()
const messageId = useId()

const message = computed(() => {
  switch (state.value) {
    case 'success': return t('labels.newsletterSuccess')
    case 'invalid': return t('labels.newsletterError')
    case 'unavailable': return t('labels.newsletterUnavailable')
    default: return ''
  }
})

const submit = async () => {
  state.value = 'pending'
  try {
    await $fetch('/api/newsletter', { method: 'POST', body: { email: email.value, website: website.value } })
    state.value = 'success'
    email.value = ''
  }
  catch (error) {
    // 422 : adresse refusée par la route ; sinon l'inscription n'a pas pu être enregistrée
    state.value = error instanceof Error && 'statusCode' in error && error.statusCode === 422 ? 'invalid' : 'unavailable'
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
        :aria-describedby="message ? messageId : undefined"
        :aria-invalid="state === 'invalid'"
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
      v-if="message"
      :id="messageId"
      role="status"
      class="mt-1 text-muted"
    >
      {{ message }}
    </p>
  </form>
</template>
