<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Autoplay from 'embla-carousel-autoplay'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRight, faBriefcase, faChevronLeft, faChevronRight, faPalette, faQuoteLeft,
} from '@fortawesome/free-solid-svg-icons'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { SimpleTooltip } from '@/components/ui/tooltip'
import {
  Carousel, CarouselContent, CarouselItem, type CarouselApi,
} from '@/components/ui/carousel'

import RecommendationViewer from '@/views/home/components/RecommendationViewer.vue'
import recommendations from '@/constants/home/recommendations'
import work from '@/constants/history/work'
import useLayoutStore from '@/stores/layout'
import type { Recommendation } from '@/constants/home/types'

const layout = useLayoutStore()
const { t, te } = useI18n()

/**
 * The role each letter came from. work.ts already names a letter per job (`recommendation`),
 * so the link is read from there rather than kept twice.
 */
const roleFor = (recommendationId: number) => work.find(job => job.recommendation === recommendationId)

/**
 * The line under the name: role and company, or where they're based. A card can use a shorter
 * form of a long company name (`company-short`) so it stays on one line.
 */
const subtitle = ({ key, isCompany, hasPosition }: Recommendation) => {
  const base = `home.recommendations.${key}`
  if (!isCompany) return t(`${base}.address`)
  const company = te(`${base}.company-short`) ? t(`${base}.company-short`) : t(`${base}.company`)
  return hasPosition ? `${t(`${base}.position`)}, ${company}` : company
}

/**
 * Letters slide past instead of stacking up, so the section stays the same height however many
 * there are. It moves on by itself every few seconds, and stops for good once the visitor
 * touches it (drag, arrow, dot or opening a letter) or while the pointer rests on it.
 * Visitors who ask for reduced motion get no autoplay at all.
 */
const prefersReducedMotion = typeof window !== 'undefined'
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const plugins = prefersReducedMotion
  ? []
  : [Autoplay({ delay: 7000, stopOnInteraction: true, stopOnMouseEnter: true })]

const api = ref<CarouselApi>()
const snaps = ref<number[]>([])
const selected = ref(0)

const sync = () => {
  if (!api.value) return
  snaps.value = api.value.scrollSnapList()
  selected.value = api.value.selectedScrollSnap()
}

const onInit = (carouselApi: CarouselApi) => {
  api.value = carouselApi
  sync()
  carouselApi?.on('select', sync)
  carouselApi?.on('reInit', sync)
}

/** Arrows and dots only earn their place when there's somewhere to go */
const hasMore = computed(() => snaps.value.length > 1)

/** Any manual move counts as interaction, so autoplay stands down */
const stopAutoplay = () => api.value?.plugins()?.autoplay?.stop()
const prev = () => { stopAutoplay(); api.value?.scrollPrev() }
const next = () => { stopAutoplay(); api.value?.scrollNext() }
const goTo = (index: number) => { stopAutoplay(); api.value?.scrollTo(index) }
</script>

<template>
  <section>
    <div class="flex items-center justify-center md:justify-between my-5">
      <h4
        :data-locale="layout.locale"
        class="heading font-semibold text-center md:text-left"
      >
        {{ $t('home.recommendations.title') }}
      </h4>

      <!-- Arrows sit beside the heading on wider screens; on phones, swiping does the job -->
      <div v-if="hasMore" class="hidden md:flex items-center gap-2">
        <button
          type="button"
          class="nav-button"
          :aria-label="$t('home.recommendations.previous')"
          @click="prev"
        >
          <FontAwesomeIcon :icon="faChevronLeft" class="text-[11px]" />
        </button>
        <button
          type="button"
          class="nav-button"
          :aria-label="$t('home.recommendations.next')"
          @click="next"
        >
          <FontAwesomeIcon :icon="faChevronRight" class="text-[11px]" />
        </button>
      </div>
    </div>

    <Carousel
      :opts="{ align: 'start', loop: true }"
      :plugins="plugins"
      class="focus-visible:outline-none"
      @init-api="onInit"
    >
      <CarouselContent class="-ml-6">
        <CarouselItem
          v-for="recommendation of recommendations"
          :key="recommendation.id"
          class="pl-6 md:basis-1/2 lg:basis-1/3"
        >
          <Card
            :data-locale="layout.locale"
            class="english relative flex flex-col h-full p-6 select-none ring-1 ring-white/[0.04]"
          >
            <!-- Quote mark, with the full letter link tucked into the same row -->
            <div class="flex items-center justify-between">
              <FontAwesomeIcon :icon="faQuoteLeft" class="text-yellow/80 text-[22px]" aria-hidden="true" />

              <Dialog @update:open="(open: boolean) => open && stopAutoplay()">
                <DialogTrigger
                  class="group inline-flex items-center gap-1.5 text-[11px] font-semibold text-zinc-500 hover:text-yellow focus-visible:outline-none focus-visible:text-yellow transition-colors duration-300"
                >
                  {{ $t('actions.read-full-letter') }}
                  <FontAwesomeIcon :icon="faArrowRight" class="text-[9px] group-hover:translate-x-0.5 transition-transform duration-300" />
                </DialogTrigger>

                <RecommendationViewer :recommendation="recommendation" />
              </Dialog>
            </div>

            <!-- One sentence from the letter, word for word -->
            <blockquote class="mt-4 text-[14px] leading-relaxed text-zinc-200">
              {{ $t(`home.recommendations.${recommendation.key}.quote`) }}
            </blockquote>

            <div class="mt-auto pt-6">
              <div class="flex items-center gap-3 pt-5 border-t border-white/[0.05]">
                <Avatar class="w-10 h-10 shrink-0 bg-violet-300">
                  <!-- Photo can't be right-clicked, dragged or long-pressed to save (see .protected-image) -->
                  <AvatarImage
                    :src="recommendation.photo ?? ''"
                    :alt="$t(`home.recommendations.${recommendation.key}.name`)"
                    draggable="false"
                    class="protected-image"
                  />
                  <AvatarFallback>{{ $helpers.getInitials($t(`home.recommendations.${recommendation.key}.name`)) }}</AvatarFallback>
                </Avatar>

                <!-- One line each; the letter itself carries the full names -->
                <div class="min-w-0 flex-1">
                  <p class="text-[13px] font-semibold text-white truncate">
                    {{ $t(`home.recommendations.${recommendation.key}.name`) }}
                  </p>
                  <p class="text-[11px] text-zinc-500 truncate">
                    {{ subtitle(recommendation) }}
                  </p>
                </div>

                <!-- The role this letter came from, on the History page -->
                <SimpleTooltip
                  v-if="roleFor(recommendation.id)"
                  :content="`${roleFor(recommendation.id)!.duration} · ${roleFor(recommendation.id)!.position}`"
                >
                  <RouterLink
                    :to="{ name: 'history', hash: `#work-${roleFor(recommendation.id)!.id}` }"
                    class="nav-button shrink-0"
                    :aria-label="`${$t('home.recommendations.view-role')}: ${roleFor(recommendation.id)!.position}, ${roleFor(recommendation.id)!.duration}`"
                  >
                    <FontAwesomeIcon :icon="faBriefcase" class="text-[11px]" aria-hidden="true" />
                  </RouterLink>

                  <template #content>
                    <span class="block text-zinc-400">{{ roleFor(recommendation.id)!.duration }}</span>
                    <span class="block">{{ roleFor(recommendation.id)!.position }}</span>
                  </template>
                </SimpleTooltip>

                <!-- A letter with no job behind it gets a short note instead, with nowhere to go -->
                <SimpleTooltip
                  v-else-if="$te(`home.recommendations.${recommendation.key}.context`)"
                  :content="`${$t(`home.recommendations.${recommendation.key}.context-label`)} · ${$t(`home.recommendations.${recommendation.key}.context`)}`"
                >
                  <span
                    tabindex="0"
                    class="nav-button nav-button--static shrink-0"
                    :aria-label="`${$t(`home.recommendations.${recommendation.key}.context-label`)}: ${$t(`home.recommendations.${recommendation.key}.context`)}`"
                  >
                    <FontAwesomeIcon :icon="faPalette" class="text-[11px]" aria-hidden="true" />
                  </span>

                  <template #content>
                    <span class="block text-zinc-400">{{ $t(`home.recommendations.${recommendation.key}.context-label`) }}</span>
                    <span class="block">{{ $t(`home.recommendations.${recommendation.key}.context`) }}</span>
                  </template>
                </SimpleTooltip>
              </div>
            </div>
          </Card>
        </CarouselItem>
      </CarouselContent>
    </Carousel>

    <!-- Where you are in the row; the active dot stretches into a pill -->
    <div v-if="hasMore" class="flex justify-center gap-1.5 mt-5">
      <button
        v-for="(_, index) of snaps"
        :key="index"
        type="button"
        class="dot"
        :class="{ 'dot--active': index === selected }"
        :aria-label="$t('home.recommendations.go-to', { n: index + 1 })"
        :aria-current="index === selected ? 'true' : undefined"
        @click="goTo(index)"
      />
    </div>
  </section>
</template>

<style scoped>
.nav-button {
  @apply w-8 h-8 inline-flex items-center justify-center rounded-full
    text-zinc-400 ring-1 ring-white/[0.08]
    hover:text-yellow hover:ring-yellow/40
    focus-visible:outline-none focus-visible:text-yellow focus-visible:ring-yellow/60
    transition-colors duration-300;
}

/* Same look, but it only explains: no yellow, no pointer, since it doesn't go anywhere */
.nav-button--static {
  @apply cursor-default hover:text-zinc-300 hover:ring-white/[0.16]
    focus-visible:text-zinc-300 focus-visible:ring-white/[0.24];
}

.dot {
  @apply h-1.5 w-1.5 rounded-full bg-zinc-600
    hover:bg-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow/60
    transition-all duration-300;
}

.dot--active {
  @apply w-5 bg-yellow hover:bg-yellow;
}
</style>
