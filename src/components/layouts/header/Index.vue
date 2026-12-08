<script setup lang="ts">
import Scrollbar from 'smooth-scrollbar'
import OverscrollPlugin from 'smooth-scrollbar/plugins/overscroll'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import profileConstants from '@/constants/profile/profile'
import { SimpleTooltip } from '@/components/ui/tooltip'
import Profile from './components/Profile.vue'
import Highlights from './components/Highlights.vue'
import Skills from './components/Skills.vue'
import Languages from './components/Languages.vue'

const scrollArea = ref()
let scrollbar: Scrollbar | undefined

onMounted(() => {
  Scrollbar.use(OverscrollPlugin)
  scrollbar = Scrollbar.init(scrollArea.value, {
    renderByPixels: true,
    continuousScrolling: true,
    plugins: {
      overscroll: true,
    },
  })
})

onBeforeUnmount(() => scrollbar?.destroy())
</script>

<template>
  <!-- Profile on top, scrollable details in the middle, links pinned to the bottom -->
  <section class="relative w-full h-full flex flex-col sidebar-background">
    <Profile class="shrink-0" />

    <div
      ref="scrollArea"
      class="sidebar-background flex-1 min-h-0 overflow-auto leading-6 pt-6 pb-8 px-6"
    >
      <Highlights />
      <Skills />
      <Languages />
    </div>

    <nav
      class="shrink-0 h-[52px] bg-[#1d1d27] border-t border-white/[0.05] flex items-center justify-between px-5"
      aria-label="Social links"
    >
      <SimpleTooltip v-for="social of profileConstants.SOCIALS" :key="social.id" :content="social.name">
        <a
          :href="social.url"
          :aria-label="social.name"
          target="_blank"
          rel="noopener noreferrer"
          class="w-9 h-9 grid place-items-center rounded-lg text-zinc-500 hover:text-yellow hover:bg-yellow/10 transition-colors duration-300 ease-in"
        >
          <FontAwesomeIcon :icon="social.icon" class="english text-[15px]" />
        </a>
      </SimpleTooltip>
    </nav>
  </section>
</template>

<style lang="scss">
@use '@/sass/home.scss';
.scrollbar-track {
  opacity: 0 !important;
}
</style>
