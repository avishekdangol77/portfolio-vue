import gsap from 'gsap'

const showSider = (sidebar: Element, showingSider: boolean, isMobile: boolean = false): void => {
  // On phones the slide-out panel (Sheet) already slides the sidebar in and out.
  // Moving the sidebar inside it as well made the two drift apart, so leave it in place.
  if (isMobile) {
    gsap.set(sidebar, { x: 0 })
    return
  }

  if (showingSider) {
    gsap.to(sidebar, {
      x: 0,
      ease: 'power1.inOut',
      duration: 0.5,
    })
  } else {
    gsap.to(sidebar, {
      x: isMobile ? '100%' : '60%',
      ease: 'power1.inOut',
      duration: 0.5,
    })
  }
}

export default {
  showSider,
}
