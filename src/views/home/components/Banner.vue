<script setup lang="ts">
import {
  onBeforeUnmount, onMounted, ref, VueElement, watch,
  type Ref,
} from 'vue'
import { t } from '@/i18n'
import Typed from 'typed.js'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faFileLines } from '@fortawesome/free-solid-svg-icons'

import Button from '@/components/ui/button/Button.vue'
import useLayoutStore from '@/stores/layout'
import research from '@/constants/history/research'

const layout = useLayoutStore()

/** The featured paper (the research entry flagged for the sidebar) */
const paper = research.find(item => item.showAsLatest)

const typing: Ref<VueElement|null> = ref(null)
const typed: Ref<Typed|null> = ref(null)

/** Initialise Typed */
const initTyped = () => {
  typed.value = new Typed(typing.value, {
    strings: [
      t('home.banner.develop-models'),
      t('home.banner.fine-tune-models'),
      t('home.banner.develop-websites'),
    ],
    typeSpeed: 80,
    backSpeed: 25,
    loop: true,
    cursorChar: layout.locale === 'np' ? '.' : '|',
  })
}
onMounted(() => initTyped())
watch(() => layout.locale, () => {
  if (typed.value) typed.value.destroy()
  initTyped()
})
onBeforeUnmount(() => {
  if (typed.value) typed.value.destroy()
})
</script>

<template>
  <div class="banner-overlay min-h-[80vh] md:min-h-[360px] w-full py-[60px] px-[30px] md:py-12 md:px-[60px] text-center md:text-left flex flex-col justify-center">
    <p class="english text-[12px] tracking-wide text-zinc-300 mb-3">
      <span class="inline-block w-1.5 h-1.5 rounded-full bg-yellow mr-2 align-middle" />
      {{ $t('home.banner.tagline') }}
    </p>

    <h1 class="banner-title font-extrabold text-[27px] md:text-[32px] md:max-w-[640px] leading-[1.2] md:leading-[1.25]">
      {{ $t('home.banner.title') }}
    </h1>

    <p
      class="typed-code mt-4 text-[15px] h-[48px] md:h-auto"
      :data-locale="layout.locale"
    >
      <span class="english">&lt;</span>
      <span class="text-yellow english">code</span>
      <span class="english">&gt;</span>

      {{ $t('home.banner.i') }} <span ref="typing" />

      <span class="english">&lt;/</span>
      <span class="text-yellow english">code</span>
      <span class="english">&gt;</span>
    </p>

    <div class="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
      <RouterLink :to="{ name: 'portfolio' }">
        <Button
          :data-locale="layout.locale"
          class="bg-yellow explore-btn min-w-[190px] tracking-widest uppercase text-black rounded-none py-[1.4rem] px-8 border border-yellow hover:text-white hover:bg-transparent"
        >
          {{ $t('home.banner.view-work') }}
          <FontAwesomeIcon :icon="faArrowRight" class="ml-2" />
        </Button>
      </RouterLink>

      <RouterLink :to="{ name: 'contact' }">
        <Button
          :data-locale="layout.locale"
          class="explore-btn min-w-[190px] tracking-widest uppercase rounded-none py-[1.4rem] px-8 bg-transparent text-white border border-white/25 hover:border-yellow hover:text-yellow hover:bg-transparent"
        >
          {{ $t('home.banner.get-in-touch') }}
        </Button>
      </RouterLink>

      <!-- TODO: Uncomment when the paper is published -->
      <!-- <RouterLink v-if="paper" :to="{ name: 'history', hash: `#research-${paper.id}` }">
        <Button
          class="english explore-btn tracking-widest uppercase rounded-none py-[1.4rem] px-8 bg-transparent text-white border border-white/25 hover:border-yellow hover:text-yellow hover:bg-transparent"
        >
          <FontAwesomeIcon :icon="faFileLines" class="mr-2" />
          {{ $t('home.banner.read-paper') }}
        </Button>
      </RouterLink> -->
    </div>
  </div>
</template>
