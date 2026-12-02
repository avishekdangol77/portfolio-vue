<script setup lang="ts">
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import scrollToElement from '@/lib/scrollToElement'
import education from '@/constants/history/education'
import work from '@/constants/history/work'
import research from '@/constants/history/research'
import useLayout from '@/stores/layout'
import HistoryCard from '@/views/history/components/HistoryCard.vue'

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
  <section class="english pl-4 md:pl-7 w-[98%]">
    <div class="grid md:grid-cols-2 gap-2 pt-2">
      <!-- Left column: research & publications, then education -->
      <div>
        <!-- Research & publications starts -->
        <h4
          :data-locale="layout.locale"
          class="heading english-font-only text-[17px] text-white font-semibold my-5 text-center md:text-left"
        >
          {{ $t('history.research.title') }}
        </h4>

        <div class="timeline">
          <div
            v-for="paper of research"
            :id="`research-${paper.id}`"
            :key="paper.id"
            class="timeline-item"
          >
            <div class="timeline-mark-light"></div>
            <div class="timeline-mark"></div>

            <HistoryCard :item="paper" />
          </div>
        </div>
        <!-- Research & publications ends -->

        <!-- Education starts -->
        <h4
          :data-locale="layout.locale"
          class="heading text-[17px] text-white font-semibold my-5 text-center md:text-left"
        >
          {{ $t('history.education.title') }}
        </h4>

        <div class="timeline">
          <div
            v-for="course of education"
            :id="`education-${course.id}`"
            :key="course.id"
            class="timeline-item"
          >
            <div class="timeline-mark-light"></div>
            <div class="timeline-mark"></div>

            <HistoryCard :item="course" />
          </div>
        </div>
        <!-- Education ends -->
      </div>

      <!-- Work history starts -->
      <div>
        <h4
          :data-locale="layout.locale"
          class="heading text-[17px] text-white font-semibold my-5 text-center md:text-left"
        >
          {{ $t('history.work.title') }}
        </h4>

        <div class="timeline">
          <div
            v-for="commission of work"
            :id="`work-${commission.id}`"
            :key="commission.id"
            class="timeline-item"
          >
            <div class="timeline-mark-light"></div>
            <div class="timeline-mark"></div>

            <HistoryCard :item="commission" />
          </div>
        </div>
      </div>
      <!-- Work history ends -->
    </div>

    <slot name="footer" />
  </section>
</template>

<style lang="scss" scoped>
@use '@/sass/history.scss';

/* Brief highlight on the card a sidebar link pointed to */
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
