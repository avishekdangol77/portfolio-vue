<script setup lang="ts">
import { useHead } from '@vueuse/head'
import blogs from '@/constants/blog/blogs'
import BlogCard from './components/BlogCard.vue'

/** Newest first */
const posts = [...blogs].sort((a, b) => b.id - a.id)

/** The newest post gets a wide card when that leaves an even number for the 2-column grid */
const isFeatured = (index: number): boolean => index === 0 && posts.length % 2 === 1

useHead({
  title: 'Blog | Avishek Dangol',
  meta: [
    { name: 'description', content: 'Read my articles on software development, machine learning, web technologies, and industry trends.' },
    { property: 'og:title', content: 'Blog | Avishek Dangol' },
    { property: 'og:description', content: 'Read my articles on software development, machine learning, web technologies, and industry trends.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Blog | Avishek Dangol' },
    { name: 'twitter:description', content: 'Articles on software development and machine learning.' },
  ],
})
</script>

<template>
  <section class="text-white pl-4 md:pl-7 w-[98%] pr-2 md:pr-0">
    <div class="min-h-[84vh]">
      <h4 class="english-font-only heading font-semibold my-5 text-center md:text-left">
        {{ $t('blogs.title') }}
      </h4>

      <div v-if="posts.length" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BlogCard
          v-for="(blog, index) of posts"
          :key="blog.id"
          :blog="blog"
          :featured="isFeatured(index)"
        />
      </div>
    </div>

    <slot name="footer" />
  </section>
</template>
