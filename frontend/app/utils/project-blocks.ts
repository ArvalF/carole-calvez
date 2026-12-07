import { defineAsyncComponent, type Component } from 'vue'
import type { ProjectBlockComponent } from '#shared/types/project'

/** Registre `__component` Strapi → composant Vue des blocs de la page projet (chaque bloc dans son propre chunk). */
export const projectBlockRegistry: Record<ProjectBlockComponent, Component> = {
  'project.cover': defineAsyncComponent(() => import('~/components/blocks/project/Cover.vue')),
  'project.overview': defineAsyncComponent(() => import('~/components/blocks/project/Overview.vue')),
  'project.image': defineAsyncComponent(() => import('~/components/blocks/project/Image.vue')),
  'project.image-pair': defineAsyncComponent(() => import('~/components/blocks/project/ImagePair.vue')),
}
