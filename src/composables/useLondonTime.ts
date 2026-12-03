import { onBeforeUnmount, onMounted, ref } from 'vue'

/** Live London time (e.g. "11:36") with the UK zone name (GMT or BST), updated every 30s */
export default function useLondonTime() {
  const time = ref('')
  const zone = ref('')
  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/London',
  })

  const update = (): void => {
    const now = new Date()
    time.value = timeFormatter.format(now)
    // Browsers render the zone as "GMT+0"/"GMT+1"; show the familiar UK names instead
    const londonHour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: 'Europe/London' }).format(now))
    zone.value = londonHour === now.getUTCHours() ? 'GMT' : 'BST'
  }

  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    update()
    timer = setInterval(update, 30_000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { time, zone }
}
