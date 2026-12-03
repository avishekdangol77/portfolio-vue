<script setup lang="ts">
import { computed } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

import { Card } from '@/components/ui/card'
import type { Blog } from '@/constants/blog/types'
import { readingMinutes } from '../utils'

const props = withDefaults(defineProps<{
  blog: Blog,
  /** Wide card, cover beside the text (used when a post has the row to itself) */
  featured?: boolean,
}>(), { featured: false })

const cover = computed(() => props.blog.images?.[0])
const minutes = computed(() => readingMinutes(props.blog))
</script>

<template>
  <RouterLink
    :to="{ name: 'blog', params: { blog: blog.slug } }"
    class="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
    :class="{ 'md:col-span-2': featured }"
  >
    <Card
      class="h-full flex flex-col overflow-hidden rounded-xl ring-1 ring-white/[0.05] group-hover:ring-white/[0.14] transition duration-500"
      :class="{ 'md:flex-row': featured }"
    >
      <!-- Cover: the post's first figure, on a soft backdrop -->
      <div
        v-if="cover"
        class="relative shrink-0 overflow-hidden aspect-[16/10] p-6 bg-gradient-to-br from-emerald-500/[0.14] via-emerald-500/[0.03] to-transparent"
        :class="{ 'md:w-[52%] md:aspect-auto md:min-h-[300px] md:p-10': featured }"
      >
        <div class="h-full rounded-lg bg-white p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] translate-y-1 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <img
            :src="cover.src"
            :alt="cover.alt"
            loading="lazy"
            class="w-full h-full object-contain"
          >
        </div>
      </div>

      <!-- Details -->
      <div
        class="english min-w-0 flex-1 flex flex-col p-5 border-t border-white/[0.04]"
        :class="{ 'md:p-9 md:justify-center md:border-t-0 md:border-l': featured }"
      >
        <p class="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-yellow/80">
          {{ blog.date }}
          <span class="mx-1 text-zinc-600">·</span>
          {{ $t('blogs.reading-time', { minutes }) }}
        </p>
        <h3
          class="mt-2 font-semibold text-white leading-snug group-hover:text-yellow transition-colors duration-300"
          :class="featured ? 'text-[18px] md:text-[22px]' : 'text-[15px]'"
        >
          {{ blog.title }}
        </h3>
        <p
          class="mt-3 text-[13px] leading-[1.75] text-zinc-400"
          :class="featured ? 'line-clamp-4' : 'line-clamp-2'"
        >
          {{ blog.content[0] }}
        </p>

        <span class="mt-5 inline-flex items-center gap-2 text-[12.5px] font-semibold text-zinc-300 group-hover:text-yellow transition-colors duration-300">
          {{ $t('blogs.read-post') }}
          <FontAwesomeIcon :icon="faArrowRight" class="text-[10px] group-hover:translate-x-0.5 transition-transform duration-300" />
        </span>
      </div>
    </Card>
  </RouterLink>
</template>
