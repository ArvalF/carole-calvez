<script setup lang="ts">
import type { Announcement } from '#shared/types/global'

/**
 * Pop-up « annonce importante », activée dans Strapi : affichée à l'arrivée sur le site.
 * Une fois fermée, elle ne revient qu'après `repeatDelayHours`, ou si une nouvelle version est publiée.
 */
defineProps<{
  siteName: string
}>()

const DEFAULT_REPEAT_DELAY_HOURS = 24
const HOUR_MS = 3_600_000

const { isOpen, open, close } = useOverlay()
const visible = isOpen('announcement')
/** Date de la dernière fermeture (ms), 0 si jamais fermée */
const dismissedAt = useLocalStorage('announcement-dismissed-at', 0)
/** Une seule vérification par arrivée : pas de réouverture en naviguant ou en changeant de langue */
const checked = useState('announcement:checked', () => false)

const { data } = useStrapiSingle<Announcement>('announcement', {}, { server: false, lazy: true })
const announcement = computed(() => data.value?.data ?? null)

const isDue = ({ repeatDelayHours, publishedAt }: Announcement) => {
  const delay = (repeatDelayHours ?? DEFAULT_REPEAT_DELAY_HOURS) * HOUR_MS
  const republished = publishedAt !== null && Date.parse(publishedAt) > dismissedAt.value
  return republished || Date.now() - dismissedAt.value >= delay
}

watch(announcement, (value) => {
  if (!value || checked.value) return
  checked.value = true
  if (value.enabled && isDue(value)) open('announcement')
}, { immediate: true })

const dismiss = () => {
  dismissedAt.value = Date.now()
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
      class="mt-9.25 max-w-76.5 -mb-3.5 text-list-sm lg:mt-5.75 lg:mb-0 lg:max-w-none lg:text-lead-sm"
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
