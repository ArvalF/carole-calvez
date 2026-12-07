import { defineAsyncComponent, type Component } from 'vue'
import type { LaboratoryBlockComponent } from '#shared/types/laboratory'

/** Registre `__component` Strapi → composant Vue pour la dynamic zone du single type `laboratory`. */
export const laboratoryBlockRegistry: Record<LaboratoryBlockComponent, Component> = {
  'laboratory.intro': defineAsyncComponent(() => import('~/components/blocks/laboratory/Intro.vue')),
  'laboratory.axes': defineAsyncComponent(() => import('~/components/blocks/laboratory/Axes.vue')),
}
