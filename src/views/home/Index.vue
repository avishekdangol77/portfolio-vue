<script setup lang="ts">
import { useHead } from '@vueuse/head'
import Services from '@/views/home/components/Services.vue'
// import Networks from '@/views/home/components/Networks.vue'
import Recommendations from '@/views/home/components/Recommendations.vue'
import Workshops from '@/views/home/components/Workshops.vue'
import WorkedWith from '@/views/home/components/WorkedWith.vue'
import Banner from './components/Banner.vue'
import SelectedWork from './components/SelectedWork.vue'

const TITLE = 'Avishek Dangol - Machine Learning Engineer & Full Stack Developer'
const DESCRIPTION = 'Machine learning engineer in London building explainable AI (computer vision and LLMs), and the full-stack web apps that ship it. MSc Artificial Intelligence, UWE Bristol.'

useHead({
  title: TITLE,
  meta: [
    { name: 'description', content: DESCRIPTION },
    { property: 'og:title', content: TITLE },
    { property: 'og:description', content: DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://avishekdangol.com.np/' },
    { property: 'og:image', content: 'https://avishekdangol.com.np/og-image.jpg' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: TITLE },
    { name: 'twitter:description', content: DESCRIPTION },
    { name: 'twitter:image', content: 'https://avishekdangol.com.np/og-image.jpg' },
  ],
})
</script>

<template>
  <main>
    <div class="pl-4 md:p-7 md:pr-9 text-white mx-auto">
      <div class="w-[92vw] md:w-auto">
        <div class="bg-[url('@/assets/images/local/bg.jpg')] bg-center bg-cover shadow-[0_3px_8px_0_rgba(15,15,20,0.2)]">
          <Banner />
        </div>
        <SelectedWork />
        <!-- Quick credibility right after the work: who it was for -->
        <WorkedWith />
        <Services />
        <!-- What people say comes before courses and workshops: it persuades more -->
        <Recommendations />
        <Workshops />
        <!-- My Network hidden for now: it adds little for visitors -->
        <!-- <Networks /> -->

        <slot name="footer" />
      </div>
    </div>
  </main>
</template>

<style lang="scss">
@use '@/sass/home.scss';
</style>
