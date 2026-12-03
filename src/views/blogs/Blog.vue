<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { computed, watchEffect } from 'vue'
import { useHead } from '@vueuse/head'
import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'
import Breadcrumb from '@/components/common/Breadcrumb.vue'
import blogs from '@/constants/blog/blogs'
import scrollToElement from '@/lib/scrollToElement'
import type { Blog } from '@/constants/blog/types'
import { linkCitations, readingMinutes } from './utils'
import BlogShare from './components/BlogShare.vue'

const route = useRoute()
const router = useRouter()

/** Found by its readable slug, or by the old numeric id (/blogs/1) so links shared before still work */
const currentBlog = computed<Blog | undefined>(() => {
  const param = String(route.params.blog)
  return blogs.find(blog => blog.slug === param) ?? blogs.find(blog => String(blog.id) === param)
})

// Old numeric address: swap it for the readable one, without adding a history entry
watchEffect(() => {
  const blog = currentBlog.value
  if (blog && route.params.blog !== blog.slug) {
    router.replace({ name: 'blog', params: { blog: blog.slug }, hash: route.hash })
  }
})

const getImage = (index: number) => currentBlog.value?.images?.find(image => image.afterIndex === index)

/** Paragraphs, with citations like "(Chen, S., 2025)" linked to the reference list */
const paragraphs = computed(() => {
  const blog = currentBlog.value
  return blog ? blog.content.map(paragraph => linkCitations(paragraph, blog)) : []
})

const minutes = computed(() => (currentBlog.value ? readingMinutes(currentBlog.value) : 0))

const openImage = (src: string, caption?: string): void => {
  Fancybox.show([{ src, caption }])
}

// Update meta tags for social sharing (reactive, so it follows route changes)
useHead(computed(() => {
  const blog = currentBlog.value
  if (!blog) return {}

  const description = blog.content?.[0]?.substring(0, 160) || 'Read this blog post by Avishek Dangol'
  const url = window.location.origin + route.fullPath
  const image = blog.images?.[0]?.src
  const imageUrl = image ? new URL(image, window.location.origin).href : undefined

  return {
    title: `${blog.title} | Avishek Dangol`,
    meta: [
      { name: 'description', content: description },
      // Open Graph tags
      { property: 'og:title', content: blog.title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: url },
      { property: 'og:site_name', content: 'Avishek Dangol' },
      // Twitter Card tags
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: blog.title },
      { name: 'twitter:description', content: description },
      ...(imageUrl ? [
        { property: 'og:image', content: imageUrl },
        { name: 'twitter:image', content: imageUrl },
      ] : []),
    ],
  }
}))
</script>

<template>
  <section
    v-if="currentBlog"
    class="blog text-white pl-4 md:pl-7 w-[98%] pr-2 md:pr-0"
  >
    <!-- One readable column, centred in the page -->
    <article class="english max-w-[700px] mx-auto">
      <Breadcrumb
        :breadcrumbs="$route.meta.breadcrumb"
        :current-page="currentBlog.title"
      />

      <!-- Header: date and reading time, then the title -->
      <header class="mt-8 mb-10">
        <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-yellow/80">
          {{ currentBlog.date }}
          <span class="mx-1.5 text-zinc-600">·</span>
          {{ $t('blogs.reading-time', { minutes }) }}
        </p>
        <h1 class="english-font-only mt-3 text-[26px] md:text-[34px] font-semibold leading-[1.2] text-white">
          {{ currentBlog.title }}
        </h1>

        <BlogShare :title="currentBlog.title" class="mt-6" />
      </header>

      <!-- Body -->
      <div class="prose-blog">
        <template v-for="(segments, index) of paragraphs" :key="index">
          <p :class="{ lead: index === 0 }">
            <template v-for="(segment, part) of segments" :key="part">
              <a
                v-if="segment.reference !== undefined"
                :href="`#ref-${segment.reference + 1}`"
                class="citation"
                @click.prevent="scrollToElement(`ref-${segment.reference + 1}`)"
              >{{ segment.text }}</a>
              <template v-else>{{ segment.text }}</template>
            </template>
          </p>

          <!-- Key figures -->
          <aside
            v-if="currentBlog.highlights && currentBlog.highlights.afterIndex === index"
            class="my-10"
            :aria-label="$t('blogs.in-numbers')"
          >
            <p class="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              {{ $t('blogs.in-numbers') }}
            </p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li
                v-for="item of currentBlog.highlights.items"
                :key="item.value"
                class="p-4 rounded-xl bg-white/[0.03] ring-1 ring-inset ring-white/[0.06]"
              >
                <p class="text-[22px] font-semibold text-yellow tabular-nums leading-none">{{ item.value }}</p>
                <p class="mt-2 text-[12.5px] leading-[1.6] text-zinc-400">{{ item.label }}</p>
                <p v-if="item.source" class="mt-1.5 text-[11px] text-zinc-600">{{ item.source }}</p>
              </li>
            </ul>
          </aside>

          <!-- Figure: framed, opens full screen -->
          <figure v-if="getImage(index)" class="my-10">
            <button
              type="button"
              class="block w-full rounded-xl overflow-hidden bg-white p-3 ring-1 ring-white/10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
              :aria-label="$t('blogs.open-image')"
              @click="openImage(getImage(index)!.src, getImage(index)?.caption)"
            >
              <img
                :src="getImage(index)?.src"
                :alt="getImage(index)?.alt"
                class="w-full h-auto"
              >
            </button>
            <figcaption v-if="getImage(index)?.caption" class="mt-3 text-[12px] leading-[1.6] text-zinc-500">
              {{ getImage(index)?.caption }}
            </figcaption>
          </figure>
        </template>
      </div>

      <!-- References: numbered, quiet until hovered -->
      <section class="mt-14 pt-8 border-t border-white/[0.06]">
        <h2 class="mb-5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
          {{ $t('blogs.references') }}
        </h2>
        <ol class="references">
          <li
            v-for="(reference, index) of currentBlog.references"
            :id="`ref-${index + 1}`"
            :key="reference.link"
          >
            {{ reference.author }}
            <a
              :href="reference.link"
              target="_blank"
              rel="noopener noreferrer"
            >{{ reference.title }}</a>
            {{ reference.details }}
          </li>
        </ol>
      </section>

      <RouterLink
        :to="{ name: 'blogs' }"
        class="mt-10 mb-12 inline-flex items-center gap-2 text-[12.5px] font-medium text-zinc-400 hover:text-yellow transition-colors duration-300"
      >
        <span aria-hidden="true">←</span> {{ $t('blogs.all-posts') }}
      </RouterLink>
    </article>

    <slot name="footer" />
  </section>
</template>

<style lang="scss" scoped>
/* Article paragraphs (direct children only, so figure and highlight text keep their own styles): larger, normal letter spacing, comfortable line length (set by the column) */
.prose-blog > p {
  margin-bottom: 1.4em;
  font-size: 15px;
  line-height: 1.85;
  letter-spacing: 0;
  color: #a1a1aa;

  &.lead {
    font-size: 16.5px;
    line-height: 1.75;
    color: #e4e4e7;
  }
}

.citation {
  color: #d4d4d8;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, .2);
  text-underline-offset: 3px;
  transition: color .3s ease, text-decoration-color .3s ease;

  &:hover {
    color: #FFC107;
    text-decoration-color: currentColor;
  }
}

.references {
  list-style: decimal;
  padding-left: 1.4em;
  font-size: 12.5px;
  line-height: 1.7;
  color: #71717a;

  li {
    padding-left: .3em;
    margin-bottom: .7em;
    border-radius: 6px;
    transition: background-color .6s ease;
  }

  li::marker {
    color: #52525b;
  }

  li.is-targeted {
    background-color: rgba(255, 193, 7, .08);
  }

  a {
    color: #d4d4d8;
    text-decoration: underline;
    text-decoration-color: rgba(255, 255, 255, .15);
    text-underline-offset: 3px;
    transition: color .3s ease, text-decoration-color .3s ease;

    &:hover {
      color: #FFC107;
      text-decoration-color: currentColor;
    }
  }
}
</style>
