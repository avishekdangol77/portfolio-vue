<script setup lang="ts">
import {
  nextTick, onBeforeUnmount, onMounted, watch,
} from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'
import scrollToElement from '@/lib/scrollToElement'
import education from '@/constants/history/education'
import work from '@/constants/history/work'
import research from '@/constants/history/research'
import useLayout from '@/stores/layout'
import HistoryCard from '@/views/history/components/HistoryCard.vue'
import type { HistoryItem } from '@/views/history/components/types'

const layout = useLayout()
const route = useRoute()

/**
 * Bring the card named in the URL hash (e.g. #education-5) into view.
 * Waits for the preloader, since the page scroller only exists after it.
 */
watch(
  [() => route.hash, () => layout.preloaderDone],
  async ([hash, ready]) => {
    if (!hash || !ready) return
    await nextTick()
    // Give the page transition and scroller set-up a moment to finish
    setTimeout(() => scrollToElement(decodeURIComponent(hash.slice(1))), 150)
  },
  { immediate: true },
)

/** Work first: it's what most visitors come for. Research and education share the second column. */
const sections: Array<{ key: string, items: HistoryItem[] }> = [
  { key: 'work', items: work },
  { key: 'research', items: research },
  { key: 'education', items: education },
]

/** Card titles by page id (e.g. research-1), for the "See also" links between cards */
const titles = Object.fromEntries(sections.flatMap(({ key, items }) => items.map(item => [`${key}-${item.id}`, item.title])))

/** Certificate images open in Fancybox (PDFs use the in-page viewer instead) */
onMounted(() => Fancybox.bind("[data-fancybox='certificate']"))
onBeforeUnmount(() => Fancybox.unbind("[data-fancybox='certificate']"))

useHead({
  title: 'Education & Work History | Avishek Dangol',
  meta: [
    { name: 'description', content: 'Explore my educational background and professional work experience in software development and machine learning.' },
    { property: 'og:title', content: 'Education & Work History | Avishek Dangol' },
    { property: 'og:description', content: 'Explore my educational background and professional work experience in software development and machine learning.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: 'Education & Work History | Avishek Dangol' },
    { name: 'twitter:description', content: 'Educational background and professional work experience.' },
  ],
})
</script>

<template>
  <section class="english text-white pl-4 md:pl-7 w-[98%]">
    <!-- Quick links to each section on phones, where they're stacked -->
    <div class="md:hidden pt-5 pr-2">
      <nav class="flex flex-wrap gap-2" :aria-label="$t('history.sections-label')">
        <button
          v-for="section of sections"
          :key="section.key"
          type="button"
          class="px-3 py-1 rounded-full text-[12px] font-semibold text-zinc-300 bg-white/[0.03] ring-1 ring-inset ring-white/[0.08] hover:text-white"
          @click="scrollToElement(section.key)"
        >
          {{ $t(`history.${section.key}.title`) }}
        </button>
      </nav>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 xl:gap-x-12 pr-2 md:pr-0">
      <!-- Work in the first column; research and education in the second -->
      <div v-for="column of [sections.slice(0, 1), sections.slice(1)]" :key="column[0].key">
        <section
          v-for="section of column"
          :id="section.key"
          :key="section.key"
          class="mt-8 md:first:mt-5"
        >
          <h4
            :data-locale="layout.locale"
            class="heading english-font-only font-semibold mb-5"
          >
            {{ $t(`history.${section.key}.title`) }}
          </h4>

          <ol class="timeline">
            <li
              v-for="item of section.items"
              :id="`${section.key}-${item.id}`"
              :key="item.id"
              class="timeline-item"
              :class="{ 'is-milestone': item.milestone }"
            >
              <span class="timeline-mark" aria-hidden="true" />
              <HistoryCard
                :item="item"
                :related-title="item.related ? titles[item.related] : undefined"
              />
            </li>
          </ol>
        </section>
      </div>
    </div>

    <slot name="footer" />
  </section>
</template>

<style lang="scss" scoped>
/* Timeline: a thin rail down the left, a ring on it beside each card */
.timeline {
  position: relative;
  padding-left: 28px;

  &::before {
    content: '';
    position: absolute;
    top: 8px;
    bottom: 8px;
    left: 6px;
    width: 1px;
    background: linear-gradient(to bottom, rgba(255, 255, 255, .14), rgba(255, 255, 255, .04));
  }
}

.timeline-item {
  position: relative;
  padding-bottom: 20px;

  &:last-child {
    padding-bottom: 0;
  }
}

.timeline-mark {
  position: absolute;
  top: 26px; // level with the date line in the card
  left: -28px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 3px solid #FFC107;
  background: #1e1e28;
  box-shadow: 0 0 0 4px #1e1e28;
  transition: box-shadow .3s ease;
}

.timeline-item:hover .timeline-mark {
  box-shadow: 0 0 0 4px #1e1e28, 0 0 0 7px rgba(255, 193, 7, .18);
}

/* Milestones: a smaller, hollow mark, centred on the line of text */
.timeline-item.is-milestone .timeline-mark {
  top: 50%;
  left: -26px;
  width: 9px;
  height: 9px;
  margin-top: -4px;
  border-width: 2px;
  border-color: rgba(255, 193, 7, .6);
}

/* Brief highlight on the card a link pointed to */
.timeline-item.is-targeted :deep(.timeline-content) {
  animation: target-flash 2.2s ease-out;
}

@keyframes target-flash {
  0%, 35% { box-shadow: 0 0 0 2px rgba(255, 193, 7, .7), 0 0 28px rgba(255, 193, 7, .18); }
  100% { box-shadow: 0 0 0 2px rgba(255, 193, 7, 0), 0 0 28px rgba(255, 193, 7, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .timeline-item.is-targeted :deep(.timeline-content) {
    animation: none;
    box-shadow: 0 0 0 2px rgba(255, 193, 7, .7);
  }
}
</style>
