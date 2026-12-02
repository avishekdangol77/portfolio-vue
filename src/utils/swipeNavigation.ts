// Wheel events closer together than this belong to the same trackpad gesture
const GESTURE_GAP_MS = 200

/**
 * Let the two-finger trackpad swipe go back / forward in the browser.
 *
 * smooth-scrollbar cancels every wheel event it receives (continuousScrolling is off
 * because of the overscroll plugin), and a sideways swipe always has a little vertical drift,
 * so the browser never sees the gesture. This stops sideways gestures on `window` before they
 * reach smooth-scrollbar. Nothing calls preventDefault, so the browser handles them as usual:
 * history navigation, or natively scrolling anything that really scrolls sideways (e.g. code blocks).
 *
 * The direction is decided by the first event of a gesture and kept until the gesture ends,
 * so a vertical scroll that drifts sideways keeps scrolling the page.
 */
const enableSwipeNavigation = (): (() => void) => {
  let horizontalGesture = false
  let lastWheelAt = 0

  const onWheel = (event: WheelEvent) => {
    if (event.ctrlKey) return // pinch-zoom

    if (event.timeStamp - lastWheelAt > GESTURE_GAP_MS) {
      horizontalGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY)
    }
    lastWheelAt = event.timeStamp

    if (horizontalGesture) event.stopPropagation()
  }

  window.addEventListener('wheel', onWheel, { capture: true, passive: true })
  return () => window.removeEventListener('wheel', onWheel, { capture: true })
}

export default enableSwipeNavigation
