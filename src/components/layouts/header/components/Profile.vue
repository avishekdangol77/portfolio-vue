<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faCheck, faClock, faDownload, faEnvelope, faLocationDot,
} from '@fortawesome/free-solid-svg-icons'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import profilePhoto from '@/assets/images/local/profile.png'
import CV from '@/assets/files/CV - Avishek Dangol.pdf'
import useLayoutStore from '@/stores/layout'
import useCopyEmail from '@/composables/useCopyEmail'
import useLondonTime from '@/composables/useLondonTime'
import { SimpleTooltip } from '@/components/ui/tooltip'

const layout = useLayoutStore()

/** Live London time (with GMT/BST), so visitors know the time zone */
const { time: londonTime, zone: londonZone } = useLondonTime()

/** Copy email: the button itself confirms with "Copied ✓" for a moment */
const { email, copied, copyEmail } = useCopyEmail()
</script>

<template>
  <div class="profile-card relative overflow-hidden px-6 pt-7 pb-6">
    <!-- Identity -->
    <div class="relative flex items-center gap-3.5">
      <Avatar
        class="w-[60px] h-[60px] shrink-0 select-none pointer-events-none ring-2 ring-yellow/60 ring-offset-[3px] ring-offset-[#262632]"
      >
        <AvatarImage :src="profilePhoto" alt="Avishek Dangol" />
        <AvatarFallback>AD</AvatarFallback>
      </Avatar>

      <div class="min-w-0">
        <router-link :to="{ name: 'home' }">
          <h6
            :data-locale="layout.locale"
            class="profile-name text-white font-semibold leading-tight hover:text-yellow transition ease-in duration-300"
          >
            {{ $t('profile.name') }}
          </h6>
        </router-link>

        <p
          v-for="position in $t('profile.position').split('|')"
          :key="position"
          class="english profile-position text-zinc-400"
        >
          {{ position.trim() }}
        </p>
      </div>
    </div>

    <!-- Location and local time -->
    <div class="relative flex items-center justify-between mt-5 px-3 h-9 rounded-lg bg-black/20 text-zinc-400">
      <h6 :data-locale="layout.locale" class="profile-location truncate">
        <FontAwesomeIcon :icon="faLocationDot" class="english mr-1.5 text-yellow/80" />
        {{ $t('profile.city') }}
      </h6>
      <SimpleTooltip v-if="londonTime" :content="$t('sidebar.local-time')">
        <span class="english shrink-0 text-[11.5px]">
          <FontAwesomeIcon :icon="faClock" class="mr-1 text-zinc-500" />
          <span class="text-white tabular-nums">{{ londonTime }}</span>
          <span class="text-zinc-500 ml-1">{{ londonZone }}</span>
        </span>
      </SimpleTooltip>
    </div>

    <!-- Actions -->
    <div class="relative grid grid-cols-2 gap-3 mt-3">
      <a
        class="sidebar-btn bg-yellow text-[#191923] hover:brightness-110 hover:-translate-y-px"
        :href="CV"
        target="_blank"
        download="Avishek_Dangol_CV"
      >
        <FontAwesomeIcon :icon="faDownload" />
        <!-- The Nepali "download CV" phrase is too long for a half-width button -->
        <span v-if="layout.locale === 'np'" class="english">CV</span>
        <span v-else>{{ $t('profile.download-cv') }}</span>
      </a>

      <SimpleTooltip :content="email">
        <button
          type="button"
          class="sidebar-btn bg-white/[0.04] ring-1 ring-inset hover:-translate-y-px"
          :class="copied
            ? 'text-emerald-300 ring-emerald-400/50'
            : 'text-zinc-200 ring-white/10 hover:ring-yellow/60 hover:text-white'"
          @click="copyEmail"
        >
          <Transition name="swap" mode="out-in">
            <span v-if="copied" key="copied" class="flex items-center gap-1.5">
              <FontAwesomeIcon :icon="faCheck" />
              <span class="english">{{ $t('sidebar.copied') }}</span>
            </span>
            <span v-else key="copy" class="flex items-center gap-1.5">
              <FontAwesomeIcon :icon="faEnvelope" />
              <span class="english">{{ $t('sidebar.copy-email') }}</span>
            </span>
          </Transition>
          <!-- Announce the change to screen readers -->
          <span class="sr-only" aria-live="polite">{{ copied ? $t('sidebar.copied') : '' }}</span>
        </button>
      </SimpleTooltip>
    </div>
  </div>
</template>

<style scoped>
/* Quick fade/slide between "Copy email" and "Copied" */
.swap-enter-active,
.swap-leave-active {
  transition: opacity .15s ease, transform .15s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(3px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-3px);
}

/* Soft warm glow from the top-left corner instead of a flat panel */
.profile-card {
  background:
    radial-gradient(120% 90% at 0% 0%, rgba(255, 193, 7, .07), transparent 60%),
    linear-gradient(180deg, #262632 0%, #22222D 100%);
  border-bottom: 1px solid rgba(255, 255, 255, .05);
}
</style>
