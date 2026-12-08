<script lang="ts" setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@vueuse/head'
import { useI18n } from 'vue-i18n'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowLeft, faArrowRight, faArrowUpRightFromSquare, faCheck, faCopy, faEnvelope,
} from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

import Breadcrumb from '@/components/common/Breadcrumb.vue'
import useLayout from '@/stores/layout'
import useCopyEmail from '@/composables/useCopyEmail'
import projects from '@/constants/portfolio/projects'
import { SimpleTooltip } from '@/components/ui/tooltip'
import type { Project } from '@/constants/portfolio/types'
import ProjectGallery from './components/ProjectGallery.vue'
import ProjectContent from './components/ProjectContent.vue'

const route = useRoute()
const layout = useLayout()
const { t } = useI18n()
const { email, copied, copyEmail } = useCopyEmail()

/** Same order as the portfolio list: newest first */
const orderedProjects = [...projects].sort((a, b) => b.id - a.id)

const currentIndex = computed(() => orderedProjects.findIndex(project => project.key === route.params.project))
const currentProject = computed((): Project | undefined => orderedProjects[currentIndex.value])
const previousProject = computed(() => orderedProjects[currentIndex.value - 1])
const nextProject = computed(() => orderedProjects[currentIndex.value + 1])
const isMl = computed(() => currentProject.value?.field === 'ml')

// Update meta tags for social sharing
watchEffect(() => {
  if (currentProject.value) {
    const projectTitle = t(`portfolio.projects.${currentProject.value.key}.title`)
    const projectDescription = t(`portfolio.projects.${currentProject.value.key}.description.0`)
    const url = window.location.href
    const image = currentProject.value.thumbnail

    const metaTags: any[] = [
      { name: 'description', content: projectDescription },
      { property: 'og:title', content: projectTitle },
      { property: 'og:description', content: projectDescription },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: 'Avishek Dangol' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: projectTitle },
      { name: 'twitter:description', content: projectDescription },
    ]

    if (image) {
      metaTags.push(
        { property: 'og:image', content: new URL(image, window.location.origin).href },
        { name: 'twitter:image', content: new URL(image, window.location.origin).href },
      )
    }

    useHead({
      title: `${projectTitle} | Avishek Dangol`,
      meta: metaTags,
    })
  }
})
</script>

<template>
  <section
    v-if="currentProject"
    :data-locale="layout.locale"
    class="project english text-white px-4 md:pl-7 w-[98%]"
  >
    <Breadcrumb
      :breadcrumbs="$route.meta.breadcrumb"
      :currentPage="$t(`portfolio.projects.${currentProject.key}.title`)"
    />

    <!-- Header: the title gets the full width; the summary shares a row with the action buttons on desktop -->
    <header class="mt-6 md:mt-8">
      <p class="text-[10.5px] font-semibold uppercase tracking-[0.16em]">
        <span :class="isMl ? 'text-yellow' : 'text-violet-300'">{{ $t(`portfolio.fields.${currentProject.field}`) }}</span>
        <span class="mx-2 text-zinc-600">·</span>
        <span class="text-zinc-500 tabular-nums">{{ $t(`portfolio.projects.${currentProject.key}.duration`) }}</span>
      </p>

      <h1 class="mt-3 text-[26px] md:text-[34px] font-semibold leading-tight text-balance">
        {{ $t(`portfolio.projects.${currentProject.key}.title`) }}
      </h1>

      <div class="mt-3 md:flex md:items-end md:justify-between md:gap-10">
        <p class="max-w-[680px] text-[14px] md:text-[15px] leading-relaxed text-zinc-400">
          {{ $t(`portfolio.projects.${currentProject.key}.summary`) }}
        </p>

        <div
          v-if="currentProject.url || currentProject.githubRepo"
          class="mt-6 md:mt-0 md:mb-1 flex flex-wrap gap-3 shrink-0"
        >
          <a
            v-if="currentProject.url"
            :href="currentProject.url"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-yellow text-[#191923] text-[12.5px] font-semibold hover:bg-yellow/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e1e28] transition-colors duration-300"
          >
            {{ $t('portfolio.project-page.visit-site') }}
            <FontAwesomeIcon :icon="faArrowUpRightFromSquare" class="text-[11px]" />
          </a>
          <a
            v-if="currentProject.githubRepo"
            :href="currentProject.githubRepo"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 h-10 px-4 rounded-md text-[12.5px] font-semibold text-zinc-200 ring-1 ring-inset ring-white/15 hover:ring-white/40 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow transition duration-300"
          >
            <FontAwesomeIcon :icon="faGithub" class="text-[15px]" />
            {{ $t('portfolio.project-page.view-code') }}
          </a>
        </div>
      </div>
    </header>

    <!-- Key facts -->
    <dl class="mt-8 grid grid-cols-2 md:grid-cols-[1.3fr_1.3fr_1fr_auto] gap-x-6 gap-y-5 py-5 border-y border-white/[0.06]">
      <div class="min-w-0">
        <dt class="fact-label">{{ $t('portfolio.project-page.role') }}</dt>
        <dd class="fact-value">{{ $t(`portfolio.projects.${currentProject.key}.position`) }}</dd>
      </div>

      <div class="min-w-0">
        <dt class="fact-label">
          {{ currentProject.isClient ? $t('portfolio.project-page.client') : $t('portfolio.project-page.organisation') }}
        </dt>
        <dd class="fact-value">
          <SimpleTooltip :content="$t(`portfolio.projects.${currentProject.key}.client`)">
            <component
              :is="currentProject.clientUrl ? 'a' : 'span'"
              :href="currentProject.clientUrl"
              :target="currentProject.clientUrl ? '_blank' : undefined"
              :rel="currentProject.clientUrl ? 'noopener' : undefined"
              :class="{ 'fact-link': currentProject.clientUrl }"
            >
              {{ currentProject.clientAbbr
                ? $t(`portfolio.projects.${currentProject.key}.client-abbr`)
                : $t(`portfolio.projects.${currentProject.key}.client`) }}
            </component>
          </SimpleTooltip>
        </dd>
      </div>

      <div class="min-w-0">
        <dt class="fact-label">{{ $t('portfolio.project-page.location') }}</dt>
        <dd class="fact-value">
          <SimpleTooltip :content="currentProject.googleMapUrl ? $t('actions.view-on-google-map') : undefined">
            <component
              :is="currentProject.googleMapUrl ? 'a' : 'span'"
              :href="currentProject.googleMapUrl"
              :target="currentProject.googleMapUrl ? '_blank' : undefined"
              :rel="currentProject.googleMapUrl ? 'noopener' : undefined"
              :class="{ 'fact-link': currentProject.googleMapUrl }"
            >
              {{ $t(`portfolio.projects.${currentProject.key}.location`) }}
            </component>
          </SimpleTooltip>
        </dd>
      </div>

      <div>
        <dt class="fact-label">{{ $t('portfolio.project-page.status') }}</dt>
        <dd class="fact-value inline-flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          {{ $t(`portfolio.projects.${currentProject.key}.status`) }}
        </dd>
      </div>
    </dl>

    <main>
      <ProjectGallery
        v-if="currentProject.snapshots.length"
        class="mt-10"
        :snapshots="currentProject.snapshots"
      />
      <ProjectContent
        class="mt-14"
        :project="currentProject"
      />
    </main>

    <footer class="mt-16">
      <!-- Previous / next project, in portfolio order -->
      <nav class="grid grid-cols-2 gap-4" aria-label="Projects">
        <RouterLink
          v-if="previousProject"
          :to="{ name: 'project', params: { project: previousProject.key } }"
          class="group min-w-0 p-4 md:p-5 rounded-xl ring-1 ring-inset ring-white/[0.06] hover:ring-white/[0.16] hover:bg-white/[0.02] transition duration-300"
        >
          <span class="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
            <FontAwesomeIcon :icon="faArrowLeft" class="text-[10px] group-hover:-translate-x-0.5 transition-transform" />
            {{ $t('portfolio.project-page.previous-project') }}
          </span>
          <span class="block mt-1.5 text-[13px] md:text-[14px] font-semibold truncate group-hover:text-yellow transition-colors">
            {{ $t(`portfolio.projects.${previousProject.key}.title`) }}
          </span>
        </RouterLink>
        <span v-else />

        <RouterLink
          v-if="nextProject"
          :to="{ name: 'project', params: { project: nextProject.key } }"
          class="group min-w-0 p-4 md:p-5 rounded-xl text-right ring-1 ring-inset ring-white/[0.06] hover:ring-white/[0.16] hover:bg-white/[0.02] transition duration-300"
        >
          <span class="flex items-center justify-end gap-2 text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
            {{ $t('portfolio.project-page.next-project') }}
            <FontAwesomeIcon :icon="faArrowRight" class="text-[10px] group-hover:translate-x-0.5 transition-transform" />
          </span>
          <span class="block mt-1.5 text-[13px] md:text-[14px] font-semibold truncate group-hover:text-yellow transition-colors">
            {{ $t(`portfolio.projects.${nextProject.key}.title`) }}
          </span>
        </RouterLink>
      </nav>

      <!-- Get in touch -->
      <section class="mt-6 mb-6 relative overflow-hidden rounded-xl bg-[url('@/assets/images/local/bg.jpg')] bg-cover bg-center">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-5 px-6 py-7 md:px-10 md:py-9 bg-[#191923]/80">
          <div>
            <h3 class="text-[20px] md:text-[24px] font-bold leading-tight">{{ $t('portfolio.order') }}</h3>
            <p class="mt-1.5 text-[13px] text-zinc-400">{{ $t('portfolio.work-together') }}</p>
          </div>

          <div class="flex flex-wrap gap-3 shrink-0">
            <a
              :href="`mailto:${email}`"
              class="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-yellow text-[#191923] text-[12.5px] font-semibold hover:bg-yellow/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#191923] transition-colors duration-300"
            >
              <FontAwesomeIcon :icon="faEnvelope" class="text-[12px]" />
              {{ $t('portfolio.project-page.email-me') }}
            </a>
            <SimpleTooltip :content="email">
              <button
                type="button"
                class="inline-flex items-center gap-2 h-10 px-4 rounded-md text-[12.5px] font-semibold ring-1 ring-inset transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
                :class="copied ? 'text-emerald-300 ring-emerald-400/40' : 'text-zinc-200 ring-white/15 hover:ring-white/40 hover:bg-white/[0.04]'"
                @click="copyEmail"
              >
                <FontAwesomeIcon :icon="copied ? faCheck : faCopy" class="text-[12px]" />
                {{ copied ? $t('sidebar.copied') : $t('sidebar.copy-email') }}
              </button>
            </SimpleTooltip>
            <span class="sr-only" aria-live="polite">{{ copied ? $t('sidebar.copied') : '' }}</span>
          </div>
        </div>
      </section>

      <slot name="footer" />
    </footer>
  </section>
</template>

<style scoped>
.fact-label {
  @apply text-[10.5px] uppercase tracking-[0.14em] text-zinc-500;
}
.fact-value {
  @apply mt-1.5 text-[13px] text-zinc-200 leading-snug;
}
.fact-link {
  @apply underline decoration-zinc-600 decoration-dotted underline-offset-4 hover:text-yellow hover:decoration-yellow transition-colors;
}
</style>
