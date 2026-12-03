<script setup lang="ts">
import { useHead } from '@vueuse/head'
import { Card } from '@/components/ui/card'
import ContactInfo from '@/views/contact/components/ContactInfo.vue'
import Contact from '@/views/contact/components/Contact.vue'
import ContactQuotes from '@/views/contact/components/ContactQuotes.vue'

useHead({
  title: 'Contact Me | Avishek Dangol',
  meta: [
    { name: 'description', content: 'Get in touch with me for web development, machine learning projects, or any collaboration opportunities. Let\'s work together!' },
    { property: 'og:title', content: 'Contact Me | Avishek Dangol' },
    { property: 'og:description', content: 'Get in touch with me for web development, machine learning projects, or any collaboration opportunities. Let\'s work together!' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: 'Contact Me | Avishek Dangol' },
    { name: 'twitter:description', content: 'Get in touch for web development and machine learning projects.' },
  ],
})
</script>

<template>
  <section class="text-white pl-4 md:pl-7 w-[98%] pr-2 md:pr-0">
    <!--
      Desktop: fill exactly the visible area (96vh, less the footer's 66px), and let the panel
      stretch to take whatever height the quotes don't need. So no gap below, and no scrolling.
    -->
    <div class="min-h-[84vh] lg:min-h-[calc(96vh-66px)] pt-4 pb-2 flex flex-col">
      <!-- One panel: the pitch and links on the left, the form on the right (stacked on phones) -->
      <Card class="lg:flex-1 overflow-hidden rounded-2xl ring-1 ring-white/[0.05] grid grid-cols-1 lg:grid-cols-2">
        <ContactInfo />
        <Contact />
      </Card>

      <!-- A word from people I've worked with, right where visitors decide to get in touch -->
      <ContactQuotes class="mt-5" />
    </div>

    <slot name="footer" />
  </section>
</template>
