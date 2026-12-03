<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'

import commissions from '@/constants/home/commissions'
import useLayoutStore from '@/stores/layout'

const layout = useLayoutStore()
</script>

<template>
  <section>
    <h4 :data-locale="layout.locale" class="heading font-semibold my-5 text-center md:text-left">
      {{ $t('home.worked-with.title') }}
    </h4>

    <!--
      Logos only, to save space: one row on desktop, three per row on smaller screens.
      Muted until hovered; the name pops up on hover (or keyboard focus) and is the logo's alt text for screen readers.
    -->
    <ul class="english flex flex-wrap justify-center gap-3">
      <li
        v-for="commission of commissions"
        :key="commission.id"
        class="w-[calc((100%-24px)/3)] lg:w-[calc((100%-96px)/9)]"
      >
        <component
          :is="commission.url ? 'a' : 'div'"
          :href="commission.url"
          :target="commission.url ? '_blank' : undefined"
          :rel="commission.url ? 'noopener noreferrer' : undefined"
          class="group relative h-[76px] grid place-items-center rounded-xl card-background ring-1 ring-white/[0.05] transition duration-300"
          :class="commission.url ? 'hover:ring-white/[0.14] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow' : ''"
        >
          <img
            :src="commission.logo"
            :alt="commission.name"
            loading="lazy"
            class="max-w-[60%] max-h-11 object-contain rounded-lg grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 transition duration-500"
          >

          <!-- Name label, shown above the tile on hover -->
          <span
            class="pointer-events-none absolute z-10 bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#191923] ring-1 ring-white/10 shadow-lg text-[11.5px] text-zinc-200 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition duration-200"
            aria-hidden="true"
          >
            {{ commission.name }}
            <FontAwesomeIcon
              v-if="commission.url"
              :icon="faArrowUpRightFromSquare"
              class="ml-1 text-[8.5px] text-yellow"
            />
          </span>
        </component>
      </li>
    </ul>
  </section>
</template>
