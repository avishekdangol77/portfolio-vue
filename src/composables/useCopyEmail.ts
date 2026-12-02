import { onBeforeUnmount, ref } from 'vue'

/**
 * Copy the contact email to the clipboard; `copied` stays true for 2s so the button can confirm.
 * Falls back to opening the mail app if the clipboard isn't available.
 */
export default function useCopyEmail() {
  const email: string = import.meta.env.VITE_APP_EMAIL_ADDRESS
  const copied = ref(false)
  let copiedTimer: ReturnType<typeof setTimeout> | undefined

  const copyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(email)
      copied.value = true
      clearTimeout(copiedTimer)
      copiedTimer = setTimeout(() => { copied.value = false }, 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  onBeforeUnmount(() => clearTimeout(copiedTimer))

  return { email, copied, copyEmail }
}
