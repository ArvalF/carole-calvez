<script setup lang="ts">
import { useFocusTrap } from '@vueuse/integrations/useFocusTrap'

/**
 * Panneau blanc centré, fixe à l'écran, partagé par la modale « À propos », le menu mobile et la pop-up.
 * Fond flouté sur desktop, fermeture par « Close × », Échap ou clic à l'extérieur, focus piégé.
 */
const props = withDefaults(defineProps<{
  open: boolean
  label: string
  siteName: string
  /** `full` : occupe la hauteur de l'écran sur mobile (À propos) — `auto` : hauteur du contenu */
  height?: 'full' | 'auto'
}>(), {
  height: 'auto',
})

const emit = defineEmits<{ close: [] }>()

const { t } = useI18n()
const panel = useTemplateRef<HTMLElement>('panel')
const { activate, deactivate } = useFocusTrap(panel, { allowOutsideClick: true, escapeDeactivates: false })

const body = ref<HTMLElement | null>(null)
const locked = useScrollLock(body)
onMounted(() => {
  body.value = document.body
})

watch(() => props.open, async (open) => {
  locked.value = open
  if (open) {
    await nextTick()
    activate()
  }
  else {
    deactivate()
  }
}, { flush: 'post' })

onKeyStroke('Escape', () => {
  if (props.open) emit('close')
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-soft"
      leave-active-class="transition-opacity duration-200 ease-soft"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div v-if="open">
        <div
          class="fixed inset-0 z-20 lg:backdrop-overlay"
          aria-hidden="true"
          @click="emit('close')"
        />
        <div
          ref="panel"
          role="dialog"
          aria-modal="true"
          :aria-label="label"
          class="fixed inset-x-panel-inset-sm top-0 z-40 flex flex-col overflow-y-auto bg-default lg:inset-x-auto lg:top-4.5 lg:left-1/2 lg:max-h-panel lg:w-panel lg:-translate-x-1/2"
          :class="height === 'full' ? 'bottom-7 lg:bottom-auto' : 'max-h-panel'"
        >
          <div class="pt-header-top-sm text-center">
            <AppLogo :name="siteName" />
          </div>
          <div class="flex-1 pr-panel-r-sm pl-panel-l-sm lg:pr-panel-r lg:pl-panel-l">
            <slot />
          </div>
          <div class="mt-7.5 pb-4 text-center">
            <button
              type="button"
              class="text-close"
              @click="emit('close')"
            >
              {{ t('labels.close') }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
