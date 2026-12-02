<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faBrain, faCode } from '@fortawesome/free-solid-svg-icons'
import { Card } from '@/components/ui/card'
import services from '@/constants/home/services'
import projects from '@/constants/portfolio/projects'
import useLayoutStore from '@/stores/layout'

const layout = useLayoutStore()

const icons: Record<string, typeof faBrain> = { ml: faBrain, web: faCode }

/** One project in a field links straight to it; several link to the portfolio */
const projectLink = (field: string) => {
  const matches = projects.filter(project => project.field === field)
  return matches.length === 1
    ? { to: { name: 'project', params: { project: matches[0].key } }, count: 1 }
    : { to: { name: 'portfolio', query: { field } }, count: matches.length }
}
</script>

<template>
  <section :data-locale="layout.locale">
    <h4
      :data-locale="layout.locale"
      class="heading font-semibold my-5 text-center md:text-left"
    >
      {{ $t('home.services.title') }}
    </h4>

    <div class="w-full grid md:grid-cols-2 gap-6">
      <Card
        v-for="service of services"
        :key="service.key"
        class="p-6 flex flex-col ring-1 ring-white/[0.04]"
      >
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 shrink-0 grid place-items-center rounded-lg bg-yellow/10 text-yellow">
            <FontAwesomeIcon :icon="icons[service.value]" />
          </span>
          <h5 class="english text-[14px] font-semibold text-white">{{ service.title }}</h5>
        </div>

        <p
          v-for="description of service.description"
          :key="description"
          class="english description mt-4 text-[12.5px] leading-relaxed text-zinc-400"
        >
          {{ $t(`home.services.${service.key}.description.${description}`) }}
        </p>

        <ul class="mt-4 flex flex-wrap gap-1.5">
          <li
            v-for="skill of service.skills"
            :key="skill"
            class="english px-2 py-0.5 rounded-full text-[10.5px] text-zinc-400 ring-1 ring-inset ring-white/10"
          >
            {{ skill }}
          </li>
        </ul>

        <RouterLink
          v-if="projectLink(service.value).count"
          :to="projectLink(service.value).to"
          class="english mt-5 pt-4 border-t border-white/[0.05] text-[12px] font-semibold text-yellow group"
        >
          {{ projectLink(service.value).count === 1
            ? $t('actions.view-case-study')
            : $t('actions.view-projects', { count: projectLink(service.value).count }) }}
          <FontAwesomeIcon :icon="faArrowRight" class="ml-1 group-hover:translate-x-0.5 transition-transform" />
        </RouterLink>
      </Card>
    </div>
  </section>
</template>
