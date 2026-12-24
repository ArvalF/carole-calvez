import { defineAsyncComponent, type Component } from 'vue'
import type { HomeBlockComponent } from '#shared/types/blocks'

/** Registre unique `__component` Strapi → composant Vue (chaque bloc dans son propre chunk). */
export const homeBlockRegistry: Record<HomeBlockComponent, Component> = {
  'home.hero': defineAsyncComponent(() => import('~/components/blocks/home/Hero.vue')),
  'home.main-description': defineAsyncComponent(() => import('~/components/blocks/home/MainDescription.vue')),
  'home.projects': defineAsyncComponent(() => import('~/components/blocks/home/Projects.vue')),
  'home.image-caption': defineAsyncComponent(() => import('~/components/blocks/home/ImageCaption.vue')),
  'home.triptych': defineAsyncComponent(() => import('~/components/blocks/home/Triptych.vue')),
  'home.image-text': defineAsyncComponent(() => import('~/components/blocks/home/ImageText.vue')),
  'home.central-images': defineAsyncComponent(() => import('~/components/blocks/home/CentralImages.vue')),
  'project.image-pair': defineAsyncComponent(() => import('~/components/blocks/project/ImagePair.vue')),
  'home.references-index': defineAsyncComponent(() => import('~/components/blocks/home/ReferencesIndex.vue')),
  'home.small-image': defineAsyncComponent(() => import('~/components/blocks/home/SmallImage.vue')),
  'home.interventions-index': defineAsyncComponent(() => import('~/components/blocks/home/InterventionsIndex.vue')),
}
