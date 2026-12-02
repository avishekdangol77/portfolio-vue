import Scrollbar from 'smooth-scrollbar'

/**
 * Scroll an element into view and flash it briefly.
 *
 * The main content scrolls inside a smooth-scrollbar instance (see App.vue),
 * so native anchor jumps and element.scrollIntoView() don't move it.
 */
const scrollToElement = (id: string, { offset = 24, duration = 800 } = {}): boolean => {
  const element = document.getElementById(id)
  if (!element) return false

  const scrollbar = Scrollbar.getAll().find(instance => instance.containerEl.contains(element))
  if (scrollbar) {
    const top = scrollbar.offset.y
      + element.getBoundingClientRect().top
      - scrollbar.containerEl.getBoundingClientRect().top
      - offset
    scrollbar.scrollTo(0, Math.max(0, top), duration)
  } else {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Restart the highlight animation even if it is already running
  element.classList.remove('is-targeted')
  requestAnimationFrame(() => {
    element.classList.add('is-targeted')
    setTimeout(() => element.classList.remove('is-targeted'), 2200)
  })
  return true
}

export default scrollToElement
