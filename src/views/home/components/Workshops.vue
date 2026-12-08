<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faAward, faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { Fancybox } from '@fancyapps/ui'
import '@fancyapps/ui/dist/fancybox/fancybox.css'

import { Card } from '@/components/ui/card'
import FileViewer from '@/components/common/FileViewer.vue'
import WORKSHOPS from '@/constants/home/workshops'
import useLayoutStore from '@/stores/layout'
import { SimpleTooltip } from '@/components/ui/tooltip'

const layout = useLayoutStore()

/** Which rows show their description */
const expanded = ref<Set<number>>(new Set())
const toggle = (id: number) => {
  const next = new Set(expanded.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expanded.value = next
}

/** Image certificates open in Fancybox; PDFs use the in-page viewer */
onMounted(() => {
  Fancybox.bind("[data-fancybox='workshop']")
})
</script>

<template>
  <section :data-locale="layout.locale">
    <h4 class="english-font-only heading font-semibold my-5 text-center md:text-left">
      {{ $t('home.workshops.title') }}
    </h4>

    <!-- Compact list: click a row to read its description; the Certificate button opens the certificate -->
    <Card class="english ring-1 ring-white/[0.04] divide-y divide-white/[0.05] overflow-hidden">
      <article
        v-for="workshop of WORKSHOPS"
        :key="workshop.id"
        class="transition-colors duration-300"
        :class="expanded.has(workshop.id) ? 'bg-white/[0.02]' : 'hover:bg-white/[0.02]'"
      >
        <div class="flex items-center gap-1 pr-3">
          <button
            type="button"
            class="group min-w-0 flex-1 flex items-center gap-4 pl-5 pr-2 py-3.5 text-left focus-visible:outline-none focus-visible:bg-white/[0.03]"
            :aria-expanded="expanded.has(workshop.id)"
            :aria-controls="`workshop-details-${workshop.id}`"
            @click="toggle(workshop.id)"
          >
            <!-- Organiser logo, in one tone so mixed brand colours sit together -->
            <span class="hidden sm:grid w-[76px] h-9 shrink-0 place-items-center">
              <img
                :src="workshop.organiserLogo"
                alt=""
                class="max-w-full max-h-6 object-contain brightness-0 invert opacity-40 group-hover:opacity-70 transition-opacity duration-300"
              >
            </span>

            <span class="min-w-0 flex-1">
              <span class="block text-[13px] font-semibold text-white leading-snug line-clamp-2 md:line-clamp-none md:truncate group-hover:text-yellow transition-colors duration-300">
                {{ $t(`home.workshops.${workshop.key}.title`) }}
              </span>
              <span class="block mt-0.5 text-[11.5px] text-zinc-500 truncate">
                {{ $t(`home.workshops.${workshop.key}.location`) }}
              </span>
            </span>

            <span
              class="hidden md:inline shrink-0 w-[92px] text-center px-2 py-0.5 rounded-full text-[10.5px] font-medium ring-1 ring-inset"
              :class="workshop.type === 'certification'
                ? 'text-yellow/90 ring-yellow/25'
                : 'text-sky-300/90 ring-sky-300/20'"
            >
              {{ $t(`home.workshops.types.${workshop.type}`) }}
            </span>

            <span class="shrink-0 whitespace-nowrap text-right text-[11.5px] text-zinc-500 tabular-nums">
              {{ $t(`home.workshops.${workshop.key}.date`) }}
            </span>

            <FontAwesomeIcon
              :icon="faChevronDown"
              class="shrink-0 text-[10px] text-zinc-600 group-hover:text-zinc-300 transition duration-300"
              :class="{ 'rotate-180 text-zinc-300': expanded.has(workshop.id) }"
            />
          </button>

          <FileViewer
            v-if="workshop.certificate"
            :file="workshop.certificate"
            type="certificate"
            fancyboxTag="workshop"
            :title="$t(`home.workshops.${workshop.key}.title`)"
          >
            <template #trigger="{ attrs }">
              <SimpleTooltip :content="$t('actions.view-certificate')">
                <button
                  type="button"
                  v-bind="attrs"
                  class="shrink-0 h-8 px-2.5 flex items-center gap-1.5 rounded-md text-[11.5px] font-semibold text-zinc-400 ring-1 ring-inset ring-white/10 hover:text-yellow hover:ring-yellow/40 hover:bg-yellow/[0.06] focus-visible:outline-none focus-visible:ring-yellow/60 transition-colors duration-300"
                  :aria-label="`${$t('actions.view-certificate')}: ${$t(`home.workshops.${workshop.key}.title`)}`"
                >
                  <FontAwesomeIcon :icon="faAward" class="text-[12px]" />
                  <!-- Icon only on phones, where the row is tight -->
                  <span class="hidden sm:inline">{{ $t('actions.certificate') }}</span>
                </button>
              </SimpleTooltip>
            </template>
          </FileViewer>
        </div>

        <!-- Description, sliding open beneath the row -->
        <div
          :id="`workshop-details-${workshop.id}`"
          class="grid transition-[grid-template-rows] duration-300 ease-out"
          :class="expanded.has(workshop.id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
        >
          <div class="overflow-hidden">
            <p class="pl-5 sm:pl-[112px] pr-5 sm:pr-14 pb-4 text-[12.5px] leading-relaxed text-zinc-400">
              {{ $t(`home.workshops.${workshop.key}.description`) }}
            </p>
          </div>
        </div>
      </article>
    </Card>
  </section>
</template>
