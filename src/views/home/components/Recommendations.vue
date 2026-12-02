<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faQuoteLeft } from '@fortawesome/free-solid-svg-icons'
import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'

import RecommendationViewer from '@/views/home/components/RecommendationViewer.vue'
import recommendations from '@/constants/home/recommendations'
import useLayoutStore from '@/stores/layout'

const layout = useLayoutStore()
</script>

<template>
  <section>
    <h4
      :data-locale="layout.locale"
      class="heading font-semibold my-5 text-center md:text-left"
    >
      {{ $t('home.recommendations.title') }}
    </h4>

    <div class="grid md:grid-cols-3 gap-6">
      <Card
        v-for="recommendation of recommendations"
        :key="recommendation.id"
        :data-locale="layout.locale"
        class="english relative flex flex-col p-6 ring-1 ring-white/[0.04]"
      >
        <!-- Quote mark, with the full letter link tucked into the same row -->
        <div class="flex items-center justify-between">
          <FontAwesomeIcon :icon="faQuoteLeft" class="text-yellow/80 text-[22px]" aria-hidden="true" />

          <Dialog>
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
          <div class="flex items-start gap-3 pt-5 border-t border-white/[0.05]">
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

            <div class="min-w-0">
              <p class="text-[13px] font-semibold text-white truncate">
                {{ $t(`home.recommendations.${recommendation.key}.name`) }}
              </p>
              <p class="text-[11px] text-zinc-500 leading-snug min-h-[2.75em]">
                <template v-if="recommendation.isCompany">
                  <span v-if="recommendation.hasPosition">{{ $t(`home.recommendations.${recommendation.key}.position`) }}, </span>
                  {{ $t(`home.recommendations.${recommendation.key}.company`) }}
                </template>
                <template v-else>{{ $t(`home.recommendations.${recommendation.key}.address`) }}</template>
              </p>
            </div>
          </div>

        </div>
      </Card>
    </div>
  </section>
</template>
