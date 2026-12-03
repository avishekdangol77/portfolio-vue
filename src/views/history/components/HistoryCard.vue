<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight, faAward, faLink, faQuoteLeft,
} from '@fortawesome/free-solid-svg-icons'

import { Card } from '@/components/ui/card'
import FileViewer from '@/components/common/FileViewer.vue'
import recommendations from '@/constants/home/recommendations'
import allProjects from '@/constants/portfolio/projects'
import scrollToElement from '@/lib/scrollToElement'

import type { Project } from '@/constants/portfolio/types'
import type { HistoryItem } from './types'

const props = defineProps<{
  item: HistoryItem,
  /** Title of the card named in `item.related`, for the "See also" link */
  relatedTitle?: string,
}>()

/** Work: position (and address). Education: institution, university */
const subtitle = computed(() => {
  const { item } = props
  if (item.position) return item.position
  return [item.institution, item.university].filter(Boolean).join(', ')
})

const recommendation = computed(() => (props.item.recommendation
  ? recommendations.find(entry => entry.id === props.item.recommendation) ?? null
  : null))

/** Portfolio projects named in `item.projects`, in that order */
const projects = computed(() => (props.item.projects ?? [])
  .map(key => allProjects.find(project => project.key === key))
  .filter((project): project is Project => project !== undefined))
</script>

<template>
  <!-- Milestone: a small marker on the timeline rather than a full card -->
  <div v-if="item.milestone" class="flex items-center gap-3 py-1">
    <img
      v-if="item.icon"
      :src="item.icon"
      width="28"
      height="28"
      alt=""
      class="shrink-0 opacity-80"
    >
    <div>
      <p class="label">{{ item.duration }}</p>
      <p class="text-[13px] font-semibold text-white capitalize">{{ item.title.toLowerCase() }}</p>
      <p v-if="subtitle" class="text-[12.5px] text-zinc-400">{{ subtitle }}</p>
    </div>
  </div>

  <Card
    v-else
    class="timeline-content rounded-xl p-5 md:p-6 ring-1 ring-white/[0.05] transition-shadow duration-300"
  >
    <!-- Header: date (with the certificate or recommendation beside it), title, role/institution -->
    <div class="flex items-center justify-between gap-3 mb-1.5">
      <p class="label">{{ item.duration }}</p>

      <FileViewer
        v-if="item.file || recommendation"
        :file="item.file || null"
        :recommendation="recommendation"
        :type="recommendation ? 'recommendation' : 'certificate'"
        :fancybox-tag="recommendation ? '' : 'certificate'"
        :title="item.title"
      >
        <template #trigger="{ attrs }">
          <button
            type="button"
            v-bind="attrs"
            class="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold text-yellow bg-yellow/[0.08] ring-1 ring-inset ring-yellow/20 hover:bg-yellow hover:text-[#191923] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
          >
            <FontAwesomeIcon :icon="recommendation ? faQuoteLeft : faAward" class="text-[10px]" />
            {{ recommendation ? $t('actions.recommendation') : $t('actions.certificate') }}
          </button>
        </template>
      </FileViewer>
    </div>
    <h3 class="text-[14.5px] font-semibold text-white leading-snug">{{ item.title }}</h3>
    <p v-if="subtitle" class="mt-1 text-[12.5px] text-zinc-400">{{ subtitle }}</p>
    <p v-if="item.address" class="text-[12.5px] text-zinc-500">{{ item.address }}</p>
    <button
      v-if="item.related && relatedTitle"
      type="button"
      class="mt-1.5 max-w-full inline-flex items-center gap-1.5 text-[12px] text-zinc-500 hover:text-yellow transition-colors duration-300"
      @click="scrollToElement(item.related)"
    >
      <FontAwesomeIcon :icon="faLink" class="shrink-0 text-[10px]" />
      <span class="truncate">{{ $t('history.see-also') }}: <span class="text-zinc-300">{{ relatedTitle }}</span></span>
    </button>

    <!-- What I did, as short bullets -->
    <ul v-if="item.description?.length" class="mt-4 space-y-2 text-[13px] leading-[1.65] text-zinc-400">
      <li
        v-for="point of item.description"
        :key="point"
        class="relative pl-4 before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-yellow/50"
      >
        {{ point }}
      </li>
    </ul>

    <!-- Tech used -->
    <ul v-if="item.skills?.length" class="mt-4 flex flex-wrap gap-1.5">
      <li
        v-for="skill of item.skills"
        :key="skill"
        class="px-2.5 py-1 rounded-full text-[11px] text-zinc-300 ring-1 ring-inset ring-white/10"
      >
        {{ skill }}
      </li>
    </ul>

    <!-- Footer: the portfolio projects that came out of this -->
    <div v-if="projects.length" class="mt-5 pt-4 border-t border-white/[0.05]">
      <p class="mb-2.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
        {{ $t('history.projects-label') }}
      </p>
      <ul class="grid grid-cols-1 gap-1.5">
        <li v-for="project of projects" :key="project.key">
          <RouterLink
            :to="{ name: 'project', params: { project: project.key } }"
            class="group/link flex items-center gap-3 p-1.5 pr-3 rounded-lg hover:bg-white/[0.03] ring-1 ring-inset ring-transparent hover:ring-white/[0.06] transition duration-300 focus-visible:outline-none focus-visible:ring-yellow"
          >
            <img
              :src="project.thumbnail"
              alt=""
              loading="lazy"
              class="shrink-0 w-14 aspect-[16/10] rounded object-cover object-top ring-1 ring-white/[0.08]"
            >
            <span class="min-w-0 flex-1">
              <span class="block truncate text-[12.5px] font-medium text-zinc-200 group-hover/link:text-white">
                {{ $t(`portfolio.projects.${project.key}.title`) }}
              </span>
              <span class="block text-[11px] text-zinc-500">{{ $t(`portfolio.fields.${project.field}`) }}</span>
            </span>
            <FontAwesomeIcon
              :icon="faArrowRight"
              class="shrink-0 text-[10px] text-zinc-500 group-hover/link:text-yellow group-hover/link:translate-x-0.5 transition duration-300"
            />
          </RouterLink>
        </li>
      </ul>
    </div>
  </Card>
</template>

<style scoped>
.label {
  @apply text-[10.5px] font-semibold uppercase tracking-[0.14em] text-yellow/80 tabular-nums;
}
</style>
