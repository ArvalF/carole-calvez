<script setup lang="ts">
import type { Announcement } from '#shared/types/global'

/** Pop-up « annonce importante » : affichée une fois par session lorsqu'elle est activée dans Strapi. */
defineProps<{
  siteName: string
}>()

const { isOpen, open, close } = useOverlay()
const visible = isOpen('announcement')
const dismissed = useSessionStorage('announcement-dismissed', '')

const { data } = useStrapiSingle<Announcement>('announcement', {}, { server: false, lazy: true })
const announcement = computed(() => data.value?.data ?? null)

watch(announcement, (value) => {
  if (value?.enabled && dismissed.value !== value.updatedAt) open('announcement')
}, { immediate: true })

const dismiss = () => {
  if (announcement.value) dismissed.value = announcement.value.updatedAt
  close()
}
</script>

<template>
  <OverlayPanel
    :open="visible && Boolean(announcement)"
    :label="announcement?.kicker ?? 'Annonce'"
    :site-name="siteName"
    @close="dismiss"
  >
    <div
      v-if="announcement"
      class="mt-5.75 text-lead-sm"
    >
      <p class="italic">
        {{ announcement.kicker }}
      </p>
      <StrapiRichText
        :content="announcement.text"
        tag="div"
        class="rich-text-links"
      />
      <p class="mt-5.5 whitespace-pre-line">
        {{ announcement.details }}
      </p>
    </div>
  </OverlayPanel>
</template>
