<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faGlobe } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { Card } from '@/components/ui/card'
import { SimpleTooltip } from '@/components/ui/tooltip'
import type { Project } from '@/constants/portfolio/types'

const props = withDefaults(defineProps<{
  project: Project,
  /** Wide layout: preview on the left, details on the right (desktop) */
  featured?: boolean,
  /** How many skills to list before collapsing the rest into "+N" */
  maxSkills?: number,
}>(), { featured: false, maxSkills: 3 })

const isMl = computed(() => props.project.field === 'ml')
const skillLimit = computed(() => (props.featured ? Math.max(props.maxSkills, 5) : props.maxSkills))
const shownSkills = computed(() => props.project.skills.slice(0, skillLimit.value))
const hiddenSkillCount = computed(() => props.project.skills.length - shownSkills.value.length)
</script>

<template>
  <!--
    The title's link is stretched over the whole card, so the card stays clickable
    while the live-site and GitHub icons can be links of their own (links can't nest).
  -->
  <article
    class="group relative rounded-xl"
    :class="{ 'md:col-span-2': featured }"
  >
    <Card
      class="h-full flex flex-col overflow-hidden ring-1 ring-white/[0.05] group-hover:ring-white/[0.14] transition duration-500"
      :class="{ 'md:flex-row': featured }"
    >
      <!-- Preview: the screenshot in a browser frame, on a soft backdrop tinted by field -->
      <div
        class="relative shrink-0 overflow-hidden aspect-[16/10] px-6 pt-6 bg-gradient-to-br to-transparent"
        :class="[
          isMl ? 'from-yellow/[0.16] via-yellow/[0.04]' : 'from-violet-500/[0.18] via-violet-500/[0.04]',
          featured ? 'md:w-[58%] md:aspect-auto md:min-h-[340px] sm:px-10 sm:pt-10' : '',
        ]"
      >
        <div
          class="h-full flex flex-col rounded-t-lg overflow-hidden bg-[#1d1d27] ring-1 ring-white/10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out"
        >
          <div class="h-5 shrink-0 flex items-center gap-1 px-2.5 bg-[#2b2b36]" aria-hidden="true">
            <span class="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span class="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span class="w-1.5 h-1.5 rounded-full bg-white/20" />
          </div>
          <img
            :src="project.thumbnail"
            :alt="$t(`portfolio.projects.${project.key}.title`)"
            loading="lazy"
            class="flex-1 min-h-0 w-full object-cover object-top"
          >
        </div>
      </div>

      <!-- Details -->
      <div
        class="english min-w-0 flex-1 flex flex-col p-5 border-t border-white/[0.04]"
        :class="{ 'md:p-9 md:justify-center md:border-t-0 md:border-l': featured }"
      >
        <p class="text-[10px] font-semibold uppercase tracking-[0.14em]">
          <span :class="isMl ? 'text-yellow' : 'text-violet-300'">{{ $t(`portfolio.fields.${project.field}`) }}</span>
          <span class="mx-1.5 text-zinc-600">·</span>
          <span class="text-zinc-500 tabular-nums">{{ $t(`portfolio.projects.${project.key}.duration`) }}</span>
        </p>

        <h5
          class="mt-2 font-semibold text-white leading-snug group-hover:text-yellow transition-colors duration-300"
          :class="featured ? 'text-[15px] md:text-[21px]' : 'text-[15px]'"
        >
          <RouterLink
            :to="{ name: 'project', params: { project: project.key } }"
            class="[font-weight:inherit] focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-yellow"
          >
            {{ $t(`portfolio.projects.${project.key}.title`) }}
          </RouterLink>
        </h5>

        <p
          class="mt-2 leading-relaxed text-zinc-400"
          :class="featured ? 'text-[12.5px] md:text-[13.5px] md:mt-3' : 'text-[12.5px] line-clamp-2'"
        >
          {{ $t(`portfolio.projects.${project.key}.summary`) }}
        </p>

        <div class="mt-auto pt-5 flex items-center justify-between gap-4" :class="{ 'md:mt-8 md:pt-0': featured }">
          <p class="min-w-0 flex items-baseline text-[11px] text-zinc-500">
            <span class="min-w-0 truncate">
              <template v-for="(skill, index) of shownSkills" :key="skill">
                <span v-if="index" class="mx-1.5 text-zinc-700">/</span>{{ skill }}
              </template>
            </span>
            <!-- Kept out of the truncated part, and lifted above the stretched card link so hovering it shows every skill -->
            <SimpleTooltip v-if="hiddenSkillCount > 0" :content="project.skills.join(', ')">
              <span class="shrink-0 relative z-10 ml-2 text-zinc-600 hover:text-zinc-300 cursor-default transition-colors duration-300">+{{ hiddenSkillCount }}</span>
            </SimpleTooltip>
          </p>

          <div class="shrink-0 flex items-center gap-1.5">
            <!-- Sit above the stretched card link, so these open the live site / repo instead -->
            <SimpleTooltip v-if="project.url" :content="$t('portfolio.visit-site')">
              <a
                :href="project.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${$t('portfolio.visit-site')}: ${$t(`portfolio.projects.${project.key}.title`)}`"
                class="icon-link"
              >
                <FontAwesomeIcon :icon="faGlobe" class="text-[11px]" />
              </a>
            </SimpleTooltip>
            <SimpleTooltip v-if="project.githubRepo" :content="$t('portfolio.view-code')">
              <a
                :href="project.githubRepo"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${$t('portfolio.view-code')}: ${$t(`portfolio.projects.${project.key}.title`)}`"
                class="icon-link"
              >
                <FontAwesomeIcon :icon="faGithub" class="text-[12px]" />
              </a>
            </SimpleTooltip>

            <span
              class="shrink-0 w-7 h-7 grid place-items-center rounded-full ring-1 ring-inset ring-white/10 text-zinc-500 group-hover:bg-yellow group-hover:ring-yellow group-hover:text-[#191923] transition-colors duration-300"
              aria-hidden="true"
            >
              <FontAwesomeIcon :icon="faArrowRight" class="text-[10px] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </span>
          </div>
        </div>
      </div>
    </Card>
  </article>
</template>

<style scoped>
.icon-link {
  @apply relative z-10 w-7 h-7 grid place-items-center rounded-full text-zinc-500 ring-1 ring-inset ring-white/10 hover:text-white hover:ring-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow transition-colors duration-300;
}
</style>
