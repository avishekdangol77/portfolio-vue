<script lang="ts" setup>
import {
  computed, nextTick, ref, watch,
} from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faChevronLeft, faChevronRight, faExpand } from '@fortawesome/free-solid-svg-icons'
import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'

import type { Snapshot } from './types'

const props = defineProps<{ snapshots: Snapshot[] }>()

const current = ref(0)
const active = computed(() => props.snapshots[current.value])
const thumbStrip = ref<HTMLElement | null>(null)

/** Back to the first screenshot when moving between projects */
watch(() => props.snapshots, () => { current.value = 0 })

const show = (index: number): void => {
  const count = props.snapshots.length
  current.value = (index + count) % count
}

/** Keep the active thumbnail in view in the strip */
watch(current, async index => {
  await nextTick()
  const thumb = thumbStrip.value?.children[index] as HTMLElement | undefined
  thumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
})

/** Full screen, starting at the current screenshot, with all of them to page through */
const openFullScreen = (): void => {
  Fancybox.show(
    props.snapshots.map(snapshot => ({ src: snapshot.src, caption: snapshot.caption })),
    { startIndex: current.value },
  )
}

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'ArrowLeft') show(current.value - 1)
  if (event.key === 'ArrowRight') show(current.value + 1)
}
</script>

<template>
  <div
    v-if="active"
    class="english"
    @keydown="onKeydown"
  >
    <!-- Main screenshot, in the same browser frame as the project cards -->
    <div class="group relative rounded-xl overflow-hidden ring-1 ring-white/[0.06] bg-[#1d1d27] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
      <div class="h-6 flex items-center gap-1.5 px-3 bg-[#2b2b36]" aria-hidden="true">
        <span class="w-2 h-2 rounded-full bg-white/20" />
        <span class="w-2 h-2 rounded-full bg-white/20" />
        <span class="w-2 h-2 rounded-full bg-white/20" />
      </div>

      <button
        type="button"
        class="relative block w-full aspect-[16/10] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-yellow"
        :aria-label="$t('portfolio.project-page.open-snapshot', { index: current + 1 })"
        @click="openFullScreen"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition-opacity duration-300"
          enter-from-class="opacity-0"
          leave-active-class="transition-opacity duration-150"
          leave-to-class="opacity-0"
        >
          <img
            :key="active.src"
            :src="active.src"
            :alt="active.caption"
            class="absolute inset-0 w-full h-full object-contain"
          >
        </Transition>

        <span class="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-black/50 text-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <FontAwesomeIcon :icon="faExpand" class="text-[12px]" />
        </span>
      </button>

      <!-- Previous / next, on the image -->
      <template v-if="snapshots.length > 1">
        <button
          type="button"
          class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 grid place-items-center rounded-full bg-black/50 text-white/80 backdrop-blur-sm hover:bg-yellow hover:text-[#191923] md:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow transition duration-300"
          :aria-label="$t('portfolio.project-page.previous-snapshot')"
          @click="show(current - 1)"
        >
          <FontAwesomeIcon :icon="faChevronLeft" class="text-[12px]" />
        </button>
        <button
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 grid place-items-center rounded-full bg-black/50 text-white/80 backdrop-blur-sm hover:bg-yellow hover:text-[#191923] md:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow transition duration-300"
          :aria-label="$t('portfolio.project-page.next-snapshot')"
          @click="show(current + 1)"
        >
          <FontAwesomeIcon :icon="faChevronRight" class="text-[12px]" />
        </button>
      </template>
    </div>

    <!-- Caption and position -->
    <div class="mt-3 flex items-baseline justify-between gap-4 text-[12.5px]">
      <p class="text-zinc-300 min-h-[1.5em]" aria-live="polite">{{ active.caption }}</p>
      <p class="shrink-0 text-zinc-600 tabular-nums">{{ current + 1 }} / {{ snapshots.length }}</p>
    </div>

    <!-- Thumbnails (padded so the scrolling strip doesn't clip the active ring) -->
    <div
      v-if="snapshots.length > 1"
      ref="thumbStrip"
      class="mt-2 -mx-1 px-1 pt-1 pb-2 flex gap-2.5 overflow-x-auto thumb-strip"
    >
      <button
        v-for="(snapshot, index) of snapshots"
        :key="snapshot.src"
        type="button"
        class="shrink-0 w-[92px] md:w-[112px] aspect-[16/10] rounded-md overflow-hidden ring-1 transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
        :class="index === current
          ? 'ring-yellow opacity-100'
          : 'ring-white/[0.08] opacity-50 hover:opacity-90'"
        :aria-label="$t('portfolio.project-page.show-snapshot', { index: index + 1 })"
        :aria-current="index === current"
        @click="show(index)"
      >
        <img
          :src="snapshot.src"
          alt=""
          loading="lazy"
          class="w-full h-full object-cover object-top"
        >
      </button>
    </div>
  </div>
</template>

<style scoped>
.thumb-strip {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.12) transparent;
}
</style>
