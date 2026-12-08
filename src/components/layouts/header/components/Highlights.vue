<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight, faBriefcase, faFlask, faGraduationCap,
} from '@fortawesome/free-solid-svg-icons'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import projects from '@/constants/portfolio/projects'
import education from '@/constants/history/education'
import work from '@/constants/history/work'
import research from '@/constants/history/research'
import { SimpleTooltip } from '@/components/ui/tooltip'
import SectionLabel from './SectionLabel.vue'

// Same start year as the "Years Experience" counter on the home page
const yearsExperience = new Date().getFullYear() - 2020
// Newest degree, skipping short courses listed above it
const latestDegree = education.find(item => 'degree' in item && item.degree) ?? education[0]
const degreeShort = latestDegree.title.split(' ')[0]

/** Entries flagged `showAsLatest` in research.ts, work.ts or education.ts */
const isFeatured = (item: object): boolean => 'showAsLatest' in item && item.showAsLatest === true

interface Highlight {
  key: string, // also the card's id on the History page, so the link can scroll to it
  icon: IconDefinition,
  headline: string,
  detail: string,
  date: string,
}

const highlights: Array<Highlight> = [
  ...research.filter(isFeatured).map(item => ({
    key: `research-${item.id}`,
    icon: faFlask,
    headline: item.position,
    detail: item.title,
    date: item.duration,
  })),
  ...work.filter(isFeatured).map(item => ({
    key: `work-${item.id}`,
    icon: faBriefcase,
    headline: item.position,
    detail: item.title,
    date: item.duration,
  })),
  ...education.filter(isFeatured).map(item => ({
    key: `education-${item.id}`,
    icon: faGraduationCap,
    headline: item.title,
    detail: item.university,
    date: item.duration,
  })),
]
</script>

<template>
  <div>
    <!-- Key facts: one strip, split by hairlines -->
    <div class="facts grid grid-cols-3 rounded-xl ring-1 ring-inset ring-white/[0.06] bg-white/[0.02]">
      <div class="fact">
        <b class="english-font-only">{{ yearsExperience }}<i>+</i></b>
        <span class="english">{{ $t('sidebar.years') }}</span>
      </div>

      <SimpleTooltip :content="latestDegree.title" side="bottom">
        <router-link
          :to="{ name: 'history', hash: `#education-${latestDegree.id}` }"
          class="fact"
          :aria-label="`${latestDegree.title}, ${latestDegree.university}`"
        >
          <b class="english-font-only">{{ degreeShort }}</b>
          <span class="english">{{ latestDegree.university }}</span>
        </router-link>

        <template #content>
          <span class="block text-center font-medium text-white">{{ latestDegree.title }}</span>
          <span class="block text-center text-[10.5px] text-zinc-400 mt-0.5">{{ latestDegree.university }}, {{ latestDegree.duration }}</span>
        </template>
      </SimpleTooltip>

      <router-link :to="{ name: 'portfolio' }" class="fact">
        <b class="english-font-only">{{ projects.length }}</b>
        <span class="english">{{ $t('sidebar.projects') }}</span>
      </router-link>
    </div>

    <!-- Recent highlights -->
    <div v-if="highlights.length" class="mt-6">
      <SectionLabel :label="$t('sidebar.recent-highlights')" />

      <router-link
        v-for="highlight of highlights"
        :key="highlight.key"
        :to="{ name: 'history', hash: `#${highlight.key}` }"
        class="group flex items-start gap-3 p-3 -mx-3 rounded-xl hover:bg-white/[0.03] transition-colors duration-300"
      >
        <span class="w-9 h-9 shrink-0 grid place-items-center rounded-lg bg-yellow/10 text-yellow text-[13px]">
          <FontAwesomeIcon :icon="highlight.icon" />
        </span>

        <span class="min-w-0 flex-1">
          <span class="english block text-[12.5px] leading-snug text-white group-hover:text-yellow transition-colors duration-300">
            {{ highlight.headline }}
          </span>
          <SimpleTooltip :content="highlight.detail" side="right">
            <span class="english text-[11px] leading-snug text-zinc-400 mt-1 line-clamp-2">
              {{ highlight.detail }}
            </span>
          </SimpleTooltip>
          <span class="english block text-[10.5px] leading-snug text-zinc-500 mt-0.5">{{ highlight.date }}</span>
        </span>

        <FontAwesomeIcon
          :icon="faArrowRight"
          class="text-[10px] text-yellow self-center shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition duration-300"
        />
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.fact {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Roomier segments: more height, so number and label don't crowd each other */
  padding: 15px 6px 14px;
  transition: background-color .3s ease;
}

.fact + .fact {
  border-left: 1px solid rgba(255, 255, 255, .06);
}

a.fact:hover {
  background: rgba(255, 255, 255, .03);
}

.fact:first-child { border-radius: 12px 0 0 12px; }
.fact:last-child { border-radius: 0 12px 12px 0; }

.fact b {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -.01em;
}

.fact b i {
  font-style: normal;
  color: var(--yellow);
  margin-left: 1px;
}

.fact span {
  font-size: 11px !important;
  letter-spacing: 0;
  line-height: 1.3;
  color: #8c8c8e;
  margin-top: 5px;
  white-space: nowrap;
}
</style>
