<script lang="ts" setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

import type { ProjectProp } from './types'

defineProps<ProjectProp>()
</script>

<template>
  <section class="english">
    <div class="grid md:grid-cols-[minmax(0,1fr)_340px] gap-10 md:gap-0">
      <!-- Overview: fills its column, so there's no dead gap before the sidebar -->
      <div class="md:pr-10">
        <h5 class="section-label">{{ $t('portfolio.project-page.overview') }}</h5>
        <div class="space-y-4 text-[13.5px] leading-[1.8] text-zinc-400">
          <p v-for="description of project.description" :key="description">
            {{ $t(`portfolio.projects.${project.key}.description.${description}`) }}
          </p>
        </div>
      </div>

      <!-- Tech stack and key features, side by side with the overview on desktop -->
      <!-- Sidebar, set off by a thin divider on desktop -->
      <aside class="space-y-10 md:pl-10 md:border-l md:border-white/[0.06]">
        <div>
          <h5 class="section-label">{{ $t('portfolio.project-page.tech-stack') }}</h5>
          <ul class="flex flex-wrap gap-1.5">
            <li
              v-for="skill of project.skills"
              :key="skill"
              class="px-2.5 py-1 rounded-full text-[11.5px] text-zinc-300 ring-1 ring-inset ring-white/10"
            >
              {{ skill }}
            </li>
          </ul>
        </div>

        <div>
          <h5 class="section-label">{{ $t('portfolio.project-page.features') }}</h5>
          <ul class="grid gap-2">
            <li
              v-for="feature of project.features"
              :key="feature"
              class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.025] ring-1 ring-inset ring-white/[0.04] text-[12.5px] text-zinc-300"
            >
              <span class="shrink-0 w-5 h-5 grid place-items-center rounded-full bg-yellow/10 text-yellow">
                <FontAwesomeIcon :icon="faCheck" class="text-[9px]" />
              </span>
              {{ $t(`portfolio.features.${feature}`) }}
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.section-label {
  @apply mb-4 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500;
}
</style>
