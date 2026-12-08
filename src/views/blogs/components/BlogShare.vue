<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faLink, faShareNodes } from '@fortawesome/free-solid-svg-icons'
import { faLinkedinIn, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { SimpleTooltip } from '@/components/ui/tooltip'

const props = defineProps<{ title: string }>()

/** The post's address without any #ref-N anchor */
const url = (): string => window.location.origin + window.location.pathname

const linkedInUrl = (): string => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url())}`
const xUrl = (): string => `https://x.com/intent/post?url=${encodeURIComponent(url())}&text=${encodeURIComponent(props.title)}`

/** Phones and some browsers have a built-in share sheet (WhatsApp, Messages, …) */
const canShareNatively = typeof navigator !== 'undefined' && typeof navigator.share === 'function'
const shareNatively = (): void => {
  navigator.share({ title: props.title, url: url() }).catch(() => { /* closed by the visitor */ })
}

const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
const copyLink = async (): Promise<void> => {
  try {
    await navigator.clipboard.writeText(url())
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => { copied.value = false }, 2000)
  } catch {
    // Clipboard blocked: fall back to the browser's own prompt so the link can still be copied
    // eslint-disable-next-line no-alert -- deliberate last-resort fallback
    window.prompt(props.title, url())
  }
}
onBeforeUnmount(() => clearTimeout(copiedTimer))
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-4 gap-y-3">
    <p class="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
      {{ $t('blogs.share') }}
    </p>

    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        class="share-btn px-3.5 gap-2 text-[12px] font-medium"
        :class="{ 'is-copied': copied }"
        @click="copyLink"
      >
        <FontAwesomeIcon :icon="copied ? faCheck : faLink" class="text-[11px]" />
        <span aria-live="polite">{{ copied ? $t('blogs.link-copied') : $t('blogs.copy-link') }}</span>
      </button>

      <SimpleTooltip :content="$t('blogs.share-linkedin')">
        <a
          :href="linkedInUrl()"
          target="_blank"
          rel="noopener noreferrer"
          class="share-btn w-9"
          :aria-label="$t('blogs.share-linkedin')"
        >
          <FontAwesomeIcon :icon="faLinkedinIn" class="text-[13px]" />
        </a>
      </SimpleTooltip>

      <SimpleTooltip :content="$t('blogs.share-x')">
        <a
          :href="xUrl()"
          target="_blank"
          rel="noopener noreferrer"
          class="share-btn w-9"
          :aria-label="$t('blogs.share-x')"
        >
          <FontAwesomeIcon :icon="faXTwitter" class="text-[13px]" />
        </a>
      </SimpleTooltip>

      <SimpleTooltip v-if="canShareNatively" :content="$t('blogs.share-more')">
        <button
          type="button"
          class="share-btn w-9"
          :aria-label="$t('blogs.share-more')"
          @click="shareNatively"
        >
          <FontAwesomeIcon :icon="faShareNodes" class="text-[13px]" />
        </button>
      </SimpleTooltip>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.share-btn {
  @apply h-9 inline-flex items-center justify-center rounded-full text-zinc-300 bg-white/[0.04] ring-1 ring-inset ring-white/10 hover:text-[#191923] hover:bg-yellow hover:ring-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow transition-colors duration-300;

  &.is-copied {
    @apply text-emerald-300 bg-emerald-400/10 ring-emerald-400/30;
  }
}
</style>
