<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowRight, faClock } from '@fortawesome/free-solid-svg-icons'

import profile from '@/constants/profile/profile'
import useCopyEmail from '@/composables/useCopyEmail'
import { SimpleTooltip } from '@/components/ui/tooltip'

// Location, local time and "Copy email" already live in the sidebar, so this panel only pitches and links out
const { email } = useCopyEmail()
</script>

<template>
  <!-- Same photo-backed look as the "Let's work together" band on project pages -->
  <div class="english relative h-full overflow-hidden bg-[url('@/assets/images/local/bg.jpg')] bg-cover bg-center">
    <!--
      Three groups (who, how, where else), centred as one block with thin dividers between them.
      The spacing grows with the screen height but is capped, so it never feels cramped or stretched.
    -->
    <div class="info-stack h-full flex flex-col justify-center p-7 md:p-10 bg-gradient-to-br from-[#191923]/80 via-[#191923]/85 to-[#191923]/95">
      <!-- Who, and availability -->
      <div>
        <h3 class="english-font-only text-[26px] md:text-[30px] font-bold leading-tight text-white">
          {{ $t('contact.get-in-touch') }}
        </h3>

        <p class="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/10 ring-1 ring-inset ring-emerald-400/25 text-[12px] font-semibold text-emerald-300">
          <span class="relative flex w-2 h-2">
            <span class="absolute inset-0 rounded-full bg-emerald-400 opacity-60 animate-ping motion-reduce:animate-none" />
            <span class="relative w-2 h-2 rounded-full bg-emerald-400" />
          </span>
          {{ $t('contact.availability') }}
        </p>
        <p class="mt-4 max-w-[420px] text-[14.5px] leading-[1.65] text-zinc-200">
          {{ $t('contact.availability-detail') }}
        </p>
      </div>

      <!-- How to reach me -->
      <div class="group-divided">
        <p class="intro max-w-[420px] text-[13.5px] leading-[1.75] text-zinc-400">
          {{ $t('contact.intro') }}
        </p>

        <!-- Reply time and a direct email link, side by side when there's room -->
        <div class="reach mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <p class="flex items-center gap-2.5 text-[13px] text-zinc-300">
            <FontAwesomeIcon :icon="faClock" class="text-[12px] text-yellow" />
            {{ $t('contact.reply-time') }}
          </p>

          <a
            :href="`mailto:${email}`"
            class="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-white hover:text-yellow transition-colors duration-300"
          >
            {{ $t('contact.email-directly') }}
            <FontAwesomeIcon :icon="faArrowRight" class="text-[11px] group-hover:translate-x-0.5 transition-transform duration-300" />
          </a>
        </div>
      </div>

      <!-- Elsewhere -->
      <div class="group-divided">
        <p class="mb-3.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          {{ $t('contact.elsewhere') }}
        </p>
        <ul class="flex flex-wrap gap-2.5">
          <li v-for="social of profile.SOCIALS" :key="social.name">
            <SimpleTooltip :content="social.name">
              <a
                :href="social.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="social.name"
                class="w-10 h-10 grid place-items-center rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/10 text-zinc-200 hover:bg-yellow hover:text-[#191923] hover:ring-yellow transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow"
              >
                <FontAwesomeIcon :icon="social.icon" class="text-[14px]" />
              </a>
            </SimpleTooltip>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Space between the groups: grows with the screen height, within limits */
.info-stack {
  --group-space: clamp(20px, 3.6vh, 40px);
  gap: var(--group-space);
}

.group-divided {
  padding-top: var(--group-space);
  border-top: 1px solid rgba(255, 255, 255, .08);
}

/* Shorter laptop screens: tighter, so the page still fits without scrolling */
@media (min-width: 1024px) and (max-height: 820px) {
  .info-stack {
    --group-space: 16px;
    padding: 28px 32px;
  }
}

/* Very short screens: drop the intro line (the availability line above already says it) */
@media (min-width: 1024px) and (max-height: 760px) {
  .intro {
    display: none;
  }

  .reach {
    margin-top: 0;
  }
}
</style>
