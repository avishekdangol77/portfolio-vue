<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faQuoteRight } from '@fortawesome/free-solid-svg-icons'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import RecommendationViewer from '@/views/home/components/RecommendationViewer.vue'
import recommendations from '@/constants/home/recommendations'

/** Which letters to quote here: the two from people I've worked for */
const QUOTED = ['jeff', 'tu']
const quoted = recommendations.filter(recommendation => QUOTED.includes(recommendation.key))
</script>

<template>
  <section class="english">
    <p class="quotes-label mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
      {{ $t('contact.what-people-say') }}
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
      <Dialog v-for="recommendation of quoted" :key="recommendation.id">
        <!-- The whole card opens the full letter -->
        <DialogTrigger as-child>
          <button
            type="button"
            class="group relative overflow-hidden flex flex-col text-left px-5 py-4 rounded-xl card-background bg-gradient-to-br from-white/[0.035] to-transparent ring-1 ring-white/[0.05] hover:ring-white/[0.14] transition duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
            :aria-label="$t('contact.read-letter-from', { name: $t(`home.recommendations.${recommendation.key}.name`) })"
          >
            <!-- Oversized quote mark, as texture -->
            <FontAwesomeIcon
              :icon="faQuoteRight"
              class="absolute right-4 top-3 text-[52px] text-white/[0.035] group-hover:text-yellow/[0.08] transition-colors duration-500"
              aria-hidden="true"
            />

            <!-- One sentence from the letter, word for word -->
            <blockquote class="relative pr-8 text-[14px] font-medium leading-[1.6] text-zinc-100">
              “{{ $t(`home.recommendations.${recommendation.key}.quote`) }}”
            </blockquote>

            <div class="relative mt-auto pt-3 flex items-center gap-3">
              <!-- Photo can't be right-clicked, dragged or long-pressed to save (see .protected-image) -->
              <Avatar class="w-8 h-8 shrink-0 bg-violet-300 ring-2 ring-white/10">
                <AvatarImage
                  :src="recommendation.photo ?? ''"
                  alt=""
                  draggable="false"
                  class="protected-image"
                />
                <AvatarFallback>{{ $helpers.getInitials($t(`home.recommendations.${recommendation.key}.name`)) }}</AvatarFallback>
              </Avatar>

              <span class="min-w-0 flex-1 leading-tight">
                <span class="block truncate text-[12.5px] font-semibold text-white">
                  {{ $t(`home.recommendations.${recommendation.key}.name`) }}
                </span>
                <span class="block truncate text-[11px] text-zinc-500">
                  <template v-if="recommendation.hasPosition">{{ $t(`home.recommendations.${recommendation.key}.position`) }}, </template>
                  {{ $t(`home.recommendations.${recommendation.key}.company`) }}
                </span>
              </span>

              <span
                class="shrink-0 w-8 h-8 grid place-items-center rounded-full ring-1 ring-white/10 text-zinc-400 group-hover:bg-yellow group-hover:text-[#191923] group-hover:ring-yellow transition-colors duration-300"
                aria-hidden="true"
              >
                <FontAwesomeIcon :icon="faArrowRight" class="text-[11px] -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </span>
            </div>
          </button>
        </DialogTrigger>

        <RecommendationViewer :recommendation="recommendation" />
      </Dialog>
    </div>
  </section>
</template>

<style scoped>
/* Very short laptop screens: drop the label so the page still fits without scrolling */
@media (min-width: 1024px) and (max-height: 680px) {
  .quotes-label {
    display: none;
  }
}
</style>
