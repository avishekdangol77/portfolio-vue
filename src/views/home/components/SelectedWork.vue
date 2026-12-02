<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import projects from '@/constants/portfolio/projects'
import ProjectCard from '@/views/portfolio/components/ProjectCard.vue'
import useLayoutStore from '@/stores/layout'

const layout = useLayoutStore()

/** Projects flagged with `showOnHome`, newest first */
const featured = projects
  .filter(project => project.showOnHome)
  .sort((a, b) => b.id - a.id)
  .slice(0, 3)
</script>

<template>
  <section :data-locale="layout.locale">
    <div class="flex items-center justify-between my-5">
      <h4 :data-locale="layout.locale" class="heading font-semibold">
        {{ $t('home.selected-work.title') }}
      </h4>
      <RouterLink
        :to="{ name: 'portfolio' }"
        class="english text-[12px] font-semibold text-zinc-400 hover:text-yellow transition-colors duration-300 group"
      >
        {{ $t('home.selected-work.view-all') }}
        <FontAwesomeIcon :icon="faArrowRight" class="ml-1 group-hover:translate-x-0.5 transition-transform" />
      </RouterLink>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <ProjectCard
        v-for="project of featured"
        :key="project.id"
        :project="project"
      />
    </div>
  </section>
</template>
