<script setup lang="ts">
import { ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faArrowRotateLeft, faCircleCheck, faCircleExclamation, faPaperPlane,
} from '@fortawesome/free-solid-svg-icons'
import emailjs from 'emailjs-com'
import { useRecaptchaProvider, useChallengeV2 } from 'vue-recaptcha/head'
import { useForm } from 'vee-validate'

import { Spinner } from '@/components/ui/spinner'
import useCopyEmail from '@/composables/useCopyEmail'
import ContactValidation from './validations'

useRecaptchaProvider()
const {
  root, execute, reset, onVerify, onError, onExpired,
} = useChallengeV2({
  options: {
    size: 'invisible',
    // Show Google's "protected by reCAPTCHA" badge inside the form (next to Send), not floating over the page
    badge: 'inline',
  },
})

const { email: myEmail } = useCopyEmail()

type Status = 'idle' | 'sending' | 'sent' | 'failed'
const status = ref<Status>('idle')
const sentTo = ref('')
/** Why the last send failed, shown only on the local dev server to help debugging */
const failReason = ref('')
const isDev = import.meta.env.DEV

/** Form and validation */
const {
  values, errors, handleSubmit, resetForm, defineField,
} = useForm<{ name: string, email: string, message: string }>({
  validationSchema: ContactValidation,
})

/**
 * Check a field when the visitor leaves it, not while they're still typing.
 * Once it shows an error, re-check on every keystroke so the error clears as soon as it's fixed.
 */
const lazyThenEager = (state: { errors: string[] }) => ({ validateOnModelUpdate: state.errors.length > 0 })
const [name, nameAttrs] = defineField('name', lazyThenEager)
const [email, emailAttrs] = defineField('email', lazyThenEager)
const [message, messageAttrs] = defineField('message', lazyThenEager)

const sendMessage = (reCAPTCHA: string): void => {
  const serviceId = import.meta.env.VITE_APP_EMAIL_SERVICE_ID
  const templateId = import.meta.env.VITE_APP_EMAIL_TEMPLATE_ID
  const userId = import.meta.env.VITE_APP_EMAIL_USER_ID

  emailjs.send(serviceId, templateId, { ...values, 'g-recaptcha-response': reCAPTCHA }, userId)
    .then(() => {
      sentTo.value = values.name?.trim() ?? ''
      status.value = 'sent'
      resetForm()
    })
    .catch((error: { status?: number, text?: string }) => {
      console.error('EmailJS send failed:', error)
      failReason.value = `EmailJS ${error?.status ?? ''}: ${error?.text ?? String(error)}`
      status.value = 'failed'
    })
    // Each token works once: reset so the next message gets a fresh one
    .finally(() => reset())
}

const onSubmit = handleSubmit(() => {
  if (status.value === 'sending') return
  status.value = 'sending'
  execute()
})

onVerify(response => sendMessage(response))

/** reCAPTCHA couldn't run (e.g. blocked): show the "email me instead" message rather than spinning forever */
onError(() => {
  console.error('reCAPTCHA error')
  failReason.value = 'reCAPTCHA error'
  if (status.value === 'sending') status.value = 'failed'
})

/** The challenge timed out before it was solved: let the visitor try again */
onExpired(() => {
  if (status.value === 'sending') status.value = 'failed'
  reset()
})

const sendAnother = (): void => {
  status.value = 'idle'
}
</script>

<template>
  <div class="english h-full flex flex-col p-7 md:p-8">
    <!-- Sent: a thank-you in place of the form -->
    <div
      v-if="status === 'sent'"
      class="h-full min-h-[320px] flex flex-col items-center justify-center text-center"
      role="status"
    >
      <span class="w-14 h-14 grid place-items-center rounded-full bg-emerald-400/10 text-emerald-300">
        <FontAwesomeIcon :icon="faCircleCheck" class="text-[24px]" />
      </span>
      <h5 class="mt-5 text-[18px] font-semibold text-white">{{ $t('contact.sent-title') }}</h5>
      <p class="mt-2 max-w-[340px] text-[13.5px] leading-[1.7] text-zinc-400">
        {{ $t('contact.sent-body', { name: sentTo }) }}
      </p>
      <button
        type="button"
        class="mt-6 inline-flex items-center gap-2 text-[12.5px] font-semibold text-zinc-300 hover:text-yellow transition-colors duration-300"
        @click="sendAnother"
      >
        <FontAwesomeIcon :icon="faArrowRotateLeft" class="text-[11px]" />
        {{ $t('contact.send-another') }}
      </button>
    </div>

    <!-- v-show, not v-else: the reCAPTCHA widget lives in the form and must stay mounted -->
    <form
      v-show="status !== 'sent'"
      class="flex-1 flex flex-col"
      novalidate
      @submit="onSubmit"
    >
      <div class="flex-1 grid sm:grid-cols-2 lg:grid-rows-[auto_minmax(0,1fr)] gap-x-4 gap-y-4">
        <!-- Name -->
        <div>
          <label for="contact-name" class="field-label">{{ $t('contact.fields.name') }}</label>
          <input
            id="contact-name"
            v-model="name"
            v-bind="nameAttrs"
            type="text"
            autocomplete="name"
            class="field"
            :class="{ 'has-error': errors.name }"
            :placeholder="$t('contact.placeholders.name')"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? 'contact-name-error' : undefined"
          >
          <p v-if="errors.name" id="contact-name-error" class="field-error">{{ errors.name }}</p>
        </div>

        <!-- Email -->
        <div>
          <label for="contact-email" class="field-label">{{ $t('contact.fields.email') }}</label>
          <input
            id="contact-email"
            v-model="email"
            v-bind="emailAttrs"
            type="email"
            inputmode="email"
            autocomplete="email"
            class="field"
            :class="{ 'has-error': errors.email }"
            :placeholder="$t('contact.placeholders.email')"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'contact-email-error' : undefined"
          >
          <p v-if="errors.email" id="contact-email-error" class="field-error">{{ errors.email }}</p>
        </div>

        <!-- Message -->
        <div class="sm:col-span-2 flex flex-col">
          <label for="contact-message" class="field-label">{{ $t('contact.fields.message') }}</label>
          <textarea
            id="contact-message"
            v-model="message"
            v-bind="messageAttrs"
            rows="5"
            class="field flex-1 resize-y lg:resize-none min-h-[110px]"
            :class="{ 'has-error': errors.message }"
            :placeholder="$t('contact.placeholders.message')"
            :aria-invalid="Boolean(errors.message)"
            :aria-describedby="errors.message ? 'contact-message-error' : undefined"
          />
          <p v-if="errors.message" id="contact-message-error" class="field-error">{{ errors.message }}</p>
        </div>
      </div>

      <!-- Sending failed: offer email instead -->
      <div
        v-if="status === 'failed'"
        class="mt-5 flex items-start gap-3 p-3.5 rounded-lg bg-red-500/[0.07] ring-1 ring-inset ring-red-400/20 text-[12.5px] leading-[1.6]"
        role="alert"
      >
        <FontAwesomeIcon :icon="faCircleExclamation" class="mt-0.5 text-red-300" />
        <p class="text-zinc-300">
          <span class="font-semibold text-red-200">{{ $t('contact.failed') }}</span>
          {{ $t('contact.failed-fallback') }}
          <span v-if="isDev && failReason" class="block mt-1 font-mono text-[11px] text-red-300">{{ failReason }}</span>
          <a :href="`mailto:${myEmail}`" class="text-yellow underline underline-offset-2">{{ $t('contact.email-me') }}</a>
        </p>
      </div>

      <div class="mt-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4">
        <!-- Google's reCAPTCHA badge, rendered here (inline) -->
        <div ref="root" class="recaptcha-slot" />

        <button
          type="submit"
          class="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-yellow text-[#191923] text-[13px] font-semibold hover:bg-yellow/90 disabled:opacity-60 disabled:cursor-wait transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#2C2C39]"
          :disabled="status === 'sending'"
        >
          <Spinner v-if="status === 'sending'" />
          <FontAwesomeIcon v-else :icon="faPaperPlane" class="text-[12px]" />
          {{ status === 'sending' ? $t('contact.sending') : $t('contact.send') }}
        </button>
      </div>
    </form>
  </div>
</template>

<style lang="scss" scoped>
.field-label {
  @apply block mb-1.5 text-[12px] font-medium text-zinc-300;
}

.field {
  @apply block w-full px-3.5 py-2.5 rounded-lg bg-[#20202A] text-[13.5px] text-white ring-1 ring-inset ring-white/[0.08] placeholder:text-zinc-600 transition-shadow duration-300;

  &:hover {
    @apply ring-white/[0.15];
  }

  &:focus {
    @apply outline-none ring-2 ring-yellow/70;
  }

  &.has-error {
    @apply ring-red-400/60;
  }
}

.field-error {
  @apply mt-1.5 text-[11.5px] text-red-300;
}
</style>
