<script setup lang="ts">
import {
  computed, nextTick, onBeforeUnmount, onMounted, ref, watch,
} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHead } from '@vueuse/head'

import projects from '@/constants/portfolio/projects'
import useLayout from '@/stores/layout'

import ProjectCard from './components/ProjectCard.vue'

const layout = useLayout()
const route = useRoute()
const router = useRouter()

/** Newest first */
const allProjects = [...projects].sort((a, b) => b.id - a.id)

/** Filter options, with counts; fields with no projects are left out */
const FIELDS = ['ml', 'web'] as const
const filters = computed(() => [
  { value: 'all', count: allProjects.length },
  ...FIELDS
    .map(field => ({ value: field, count: allProjects.filter(project => project.field === field).length }))
    .filter(option => option.count),
])

/** The active filter lives in the URL (?field=ml), so it can be linked to and survives back/forward */
const activeField = computed<string>(() => {
  const { field } = route.query
  return typeof field === 'string' && FIELDS.includes(field as typeof FIELDS[number]) ? field : 'all'
})

const setField = (field: string): void => {
  router.replace({ query: field === 'all' ? {} : { field } })
}

const visibleProjects = computed(() => (activeField.value === 'all'
  ? allProjects
  : allProjects.filter(project => project.field === activeField.value)))

/** Sliding highlight: a pill behind the buttons that moves to whichever one is active */
const filterGroup = ref<HTMLElement | null>(null)
const highlight = ref({ left: 0, width: 0, animate: false })

const placeHighlight = (animate: boolean): void => {
  const group = filterGroup.value
  const button = group?.querySelector<HTMLElement>('[aria-pressed="true"]')
  if (!group || !button) return
  // Sub-pixel measurements, so the pill sits exactly behind the button
  const groupBox = group.getBoundingClientRect()
  const buttonBox = button.getBoundingClientRect()
  highlight.value = { left: buttonBox.left - groupBox.left, width: buttonBox.width, animate }
}

watch(activeField, async () => {
  await nextTick()
  placeHighlight(true)
})

/** Re-measure without animating when sizes change (web fonts loading, window resizing) */
let resizeObserver: ResizeObserver | undefined
onMounted(() => {
  placeHighlight(false)
  resizeObserver = new ResizeObserver(() => placeHighlight(false))
  if (filterGroup.value) resizeObserver.observe(filterGroup.value)
})
onBeforeUnmount(() => resizeObserver?.disconnect())

/** Feature the newest project as a wide card, but only when that leaves an even number for the 2-column grid */
const isFeatured = (index: number): boolean => index === 0 && visibleProjects.value.length % 2 === 1

useHead({
  title: 'Portfolio | Avishek Dangol',
  meta: [
    { name: 'description', content: 'Explore my portfolio of web development and machine learning projects. From full-stack applications to AI solutions, see what I can build for you.' },
    { property: 'og:title', content: 'Portfolio | Avishek Dangol' },
    { property: 'og:description', content: 'Explore my portfolio of web development and machine learning projects. From full-stack applications to AI solutions, see what I can build for you.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Portfolio | Avishek Dangol' },
    { name: 'twitter:description', content: 'Explore my portfolio of web development and machine learning projects.' },
  ],
})
</script>

<template>
  <div class="text-white pl-4 md:pl-7 w-[98%]">
    <div class="min-h-[84vh] pr-2 md:pr-0">
      <section :data-locale="layout.locale">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 my-5">
          <h4 class="english-font-only heading font-semibold text-center md:text-left">
            {{ $t('portfolio.title') }}
          </h4>

          <!-- Field filter: the yellow pill slides to the chosen button -->
          <div
            ref="filterGroup"
            role="group"
            :aria-label="$t('portfolio.filter-label')"
            class="english relative self-center md:self-auto inline-flex p-1 gap-1 rounded-full bg-white/[0.03] ring-1 ring-inset ring-white/[0.06]"
          >
            <span
              class="absolute top-1 bottom-1 left-0 rounded-full bg-yellow shadow-[0_2px_10px_-2px_rgba(250,204,21,0.45)]"
              :class="{ 'transition-[transform,width] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]': highlight.animate }"
              :style="{ width: `${highlight.width}px`, transform: `translateX(${highlight.left}px)` }"
              aria-hidden="true"
            />
            <button
              v-for="option of filters"
              :key="option.value"
              type="button"
              :aria-pressed="activeField === option.value"
              class="relative z-[1] px-3 py-1 rounded-full text-[12px] font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow/60"
              :class="activeField === option.value
                ? 'text-[#191923]'
                : 'text-zinc-400 hover:text-white'"
              @click="setField(option.value)"
            >
              {{ $t(`portfolio.fields.${option.value}`) }}
              <span
                class="ml-1 tabular-nums transition-colors duration-300"
                :class="activeField === option.value ? 'text-[#191923]/60' : 'text-zinc-600'"
              >{{ option.count }}</span>
            </button>
          </div>
        </div>

        <!-- One grid, newest first -->
        <TransitionGroup
          tag="div"
          name="project"
          class="relative grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <ProjectCard
            v-for="(project, index) of visibleProjects"
            :key="project.id"
            :project="project"
            :featured="isFeatured(index)"
          />
        </TransitionGroup>
      </section>
    </div>

    <slot name="footer" />
  </div>
</template>

<style lang="scss" scoped>
.project-move,
.project-enter-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.project-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
/* Leaving cards disappear at once, so the rest can slide straight into place */
.project-leave-active {
  display: none;
}
</style>
