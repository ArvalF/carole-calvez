<script setup lang="ts">
import type { HeroBlock } from '#shared/types/blocks'

/**
 * Titre sur un duo de photos, à la hauteur de l'écran (photo de gauche seule sur mobile).
 * Un duo est tiré au hasard à chaque chargement, sans reprendre le précédent.
 *
 * Le HTML étant mis en cache pour tous les visiteurs, le tirage se fait dans le navigateur :
 * tous les duos sont rendus, un script en ligne choisit le duo avant le premier affichage,
 * puis Vue reprend ce choix à l'hydratation. Les duos masqués (`loading="lazy"`) ne sont pas téléchargés.
 */
const props = defineProps<{
  block: HeroBlock
}>()

const STORAGE_KEY = 'hero-duo'

// Un duo dont une image a été supprimée de la médiathèque est ignoré
const duos = computed(() => props.block.duos.filter(duo => duo.left && duo.right))

const pickScript = `(function(s){
var d=s.parentElement.querySelectorAll('[data-hero-duo]'),n=d.length,p=-1,i;
try{p=Number(sessionStorage.getItem('${STORAGE_KEY}')||-1)}catch(e){}
do{i=Math.floor(Math.random()*n)}while(i===p);
try{sessionStorage.setItem('${STORAGE_KEY}',i)}catch(e){}
d.forEach(function(e,k){e.hidden=k!==i});
var m=d[i].querySelector('img');m.fetchPriority='high';m.loading='eager';
window.__heroDuo=i})(document.currentScript)`

/** Navigation interne : même tirage, sans script en ligne */
const pickDuo = (count: number): number => {
  if (count < 2) return 0
  let previous = -1
  try {
    previous = Number(sessionStorage.getItem(STORAGE_KEY) ?? -1)
  }
  catch { /* stockage indisponible */ }
  let index: number
  do index = Math.floor(Math.random() * count)
  while (index === previous)
  try {
    sessionStorage.setItem(STORAGE_KEY, String(index))
  }
  catch { /* stockage indisponible */ }
  return index
}

const active = ref(0)
const inlineScript = ref(import.meta.server && duos.value.length > 1)

if (import.meta.client) {
  const win = window as Window & { __heroDuo?: number }
  if (win.__heroDuo !== undefined) {
    active.value = win.__heroDuo
    inlineScript.value = true
    win.__heroDuo = undefined
  }
  else {
    active.value = pickDuo(duos.value.length)
  }
}

/** Côté serveur, le duo n'est pas encore connu s'il y en a plusieurs : aucune image prioritaire */
const isPriority = (index: number) => index === active.value && (import.meta.client || duos.value.length === 1)
</script>

<template>
  <section class="relative h-svh overflow-hidden">
    <div
      v-for="(duo, index) in duos"
      :key="duo.id"
      data-hero-duo
      :hidden="index !== active"
      class="size-full"
    >
      <div class="grid size-full grid-cols-1 lg:grid-cols-2">
        <StrapiImage
          :media="duo.left"
          format="large"
          sizes="(min-width: 64rem) 50vw, 100vw"
          :priority="isPriority(index)"
          class="size-full"
        />
        <StrapiImage
          :media="duo.right"
          format="large"
          sizes="50vw"
          class="size-full max-lg:hidden"
        />
      </div>
    </div>
    <component
      :is="'script'"
      v-if="inlineScript"
      v-bind="{ innerHTML: pickScript }"
    />
    <div class="absolute inset-0 flex items-center justify-center">
      <h1 class="text-center text-lead text-inverted">
        {{ block.title }}
      </h1>
    </div>
  </section>
</template>
