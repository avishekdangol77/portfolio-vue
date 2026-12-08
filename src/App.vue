<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import Scrollbar from 'smooth-scrollbar'
import OverscrollPlugin from 'smooth-scrollbar/plugins/overscroll'
import DisableScroll from '@/utils/disableScrollPlugin'
import enableSwipeNavigation from '@/utils/swipeNavigation'
import {
  ref, watch, computed, nextTick, onBeforeUnmount, getCurrentInstance, onBeforeMount,
  type Ref,
  onUnmounted,
} from 'vue'
import gsap from 'gsap'
import useLayoutStore from '@/stores/layout'

import { useI18n } from 'vue-i18n'

import { Card, CardContent } from '@/components/ui/card'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'

import Header from '@/components/layouts/header/Index.vue'
import Sidebar from '@/components/layouts/sidebar/Index.vue'
import Preloader from '@/components/layouts/preloader/Index.vue'
import SidebarButton from '@/components/common/SidebarButton.vue'
import Toaster from '@/components/ui/toast/Toaster.vue'
import { TooltipProvider } from '@/components/ui/tooltip'

import { faEllipsisV } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import profilePhoto from '@/assets/images/local/profile.png'
import navigations from '@/navigations'

import localeInit from './utils/locale'

const { locale } = useI18n()

const instance = getCurrentInstance()

const appScrollArea = ref()
const scrollbar = ref()
const currentSidebar = ref<'right'|'left'>()
const sheetOpen = ref(false)
const layout = useLayoutStore()
const currentLocale = computed((): string => layout.locale)

const getYear = computed((): number => (new Date().getFullYear()))
const currentPath = computed((): string|undefined => (instance?.proxy?.$route.path))

/** Page name for the mobile top bar (same matching as the sidebar's page label) */
const route = useRoute()
const currentPageLabel = computed((): string|undefined => navigations
  .find(nav => route.name === nav.name || route.path.indexOf(nav.name) !== -1)?.label)

/** Preloader */
const showLoader: Ref<boolean> = ref(true)
const preloaderComplete: Ref<boolean> = ref(false)

watch(preloaderComplete, (value: boolean) => {
  if (value) {
    showLoader.value = false
    layout.preloaderDone = true

    nextTick(() => {
      Scrollbar.use(DisableScroll)
      Scrollbar.use(OverscrollPlugin)
      scrollbar.value = Scrollbar.init(appScrollArea.value, {
        renderByPixels: true,
        continuousScrolling: true,
        damping: 0.05,
      })

      scrollbar.value.track.yAxis.element.remove()
      scrollbar.value.track.xAxis.element.remove()
    })
  }
})

/** However the mobile panel closes (tap outside, Escape, a link), reset the menu button from ✕ to ☰ */
watch(sheetOpen, (open: boolean) => {
  if (!open && layout.showingSidebar) layout.toggleSidebar(false)
})

/** Close the mobile slide-out panel after navigating (including to a #section on the same page) */
watch(() => instance?.proxy?.$route.fullPath, () => {
  sheetOpen.value = false
})

/** Scroll to top on page change (unless the link targets a section, e.g. /history#education-5) */
watch(currentPath, (value: string|undefined) => {
  if (instance?.proxy?.$route.hash) return
  if (value && scrollbar.value) scrollbar.value.scrollTo(0, 0, 1000)
})

/** Change Locale */
watch(currentLocale, () => {
  localeInit(locale)
})

/** Sidebar Animation */
const slideMainView = (slideLeft: boolean): void => {
  gsap.to(appScrollArea.value, {
    x: (!layout.isMobile && slideLeft) ? -120 : 0,
    duration: 0.5,
    opacity: slideLeft ? 0.5 : 1,
    ease: 'power1.inOut',
    pointerEvents: slideLeft ? 'none' : 'auto',
  })
}

const showingSidebar = computed((): boolean => (layout.showingSidebar))
watch(showingSidebar, (value: boolean) => {
  slideMainView(value)
})
const showSider = (): void => {
  currentSidebar.value = 'right'
  layout.toggleSidebar(true)
}

/** Resize Handler */
// This function determines the current breakpoint based on window width
// and updates the layout store accordingly.
const resizeHandler = () => {
  let currentBreakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl' = 'xl'

  if (window.innerWidth >= 992) currentBreakpoint = 'lg'
  else if (window.innerWidth >= 768) currentBreakpoint = 'md'
  else if (window.innerWidth >= 576) currentBreakpoint = 'sm'
  else currentBreakpoint = 'xs'

  layout.setBreakpoint(currentBreakpoint)
}

/** Lifecycle Hooks */
onBeforeMount((): void => {
  localeInit(locale)
})

// Two-finger trackpad swipe = browser back / forward
const disableSwipeNavigation = enableSwipeNavigation()

onBeforeUnmount((): void => {
  disableSwipeNavigation()
  if (scrollbar.value) {
    scrollbar.value.destroy()
  }
})

resizeHandler()
window.addEventListener('resize', resizeHandler)
onUnmounted(() => {
  window.removeEventListener('resize', resizeHandler)
})
</script>

<template>
  <section :data-locale="layout.locale" class="screen-box h-screen w-screen bg-[#191923]">
    <!-- One provider for every SimpleTooltip: moving between neighbours skips the delay -->
    <TooltipProvider :delay-duration="250" :skip-delay-duration="300">
      <!-- Preloader starts -->
      <Preloader
        v-if="showLoader"
        @loader-complete="preloaderComplete = true"
      />
      <!-- Preloader ends -->

      <Sheet v-model:open="sheetOpen">
        <!-- Mobile Topbar starts -->
        <div class="flex md:hidden justify-between items-center dark-background">
          <SheetTrigger
            class="shrink-0 h-[64px] flex items-center"
            aria-label="Open profile"
            @click="currentSidebar = 'left'"
          >
            <FontAwesomeIcon :icon="faEllipsisV" class="text-[16px] p-[30px]" />
          </SheetTrigger>

          <!-- Who and where: name links home, with the current page underneath -->
          <RouterLink
            :to="{ name: 'home' }"
            class="english min-w-0 flex items-center gap-2.5 px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow rounded-md"
          >
            <img
              :src="profilePhoto"
              alt=""
              draggable="false"
              class="protected-image shrink-0 w-8 h-8 rounded-full object-cover ring-2 ring-yellow/70"
            >
            <span class="min-w-0 text-left leading-tight">
              <span class="block text-[13px] font-semibold text-white truncate">{{ $t('profile.name') }}</span>
              <Transition name="fade" mode="out-in">
                <span
                  :key="currentPageLabel"
                  class="block mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-yellow/80"
                >{{ currentPageLabel }}</span>
              </Transition>
            </span>
          </RouterLink>

          <SheetTrigger @click="showSider">
            <SidebarButton />
          </SheetTrigger>
        </div>
        <!-- Mobile Topbar ends -->

        <div
          class="relative flex shadow-xl rounded-md justify-between h-[96vh] w-[100vw] md:w-[97.5vw] overflow-hidden dark-background md:m-4"
        >
          <!-- Header / Left side starts -->
          <div v-if="layout.isMobile ">
            <SheetContent
              v-if="currentSidebar === 'left'"
              side="left"
              class="p-0"
            >
              <Header class="w-full h-screen" />
            </SheetContent>
          </div>

          <Header v-else class="min-w-[290px] max-w-[290px]" />
          <!-- Header / Left side ends -->

          <div class="box flex-grow flex">
            <!-- Main content starts -->
            <div ref="appScrollArea" class="md:pr-[72px] md:w-[92vw]">
              <div class="top-bg">
                <div class="top-bg-overlay" />
              </div>

              <RouterView v-slot="{ Component }">
                <Transition name="fade" mode="out-in">
                  <component :is="Component" class="relative">
                    <template #footer>
                      <footer class="mt-4 pb-16 md:pb-0">
                        <Card>
                          <CardContent class="pb-4">
                            <div class="flex justify-between items-center text-[11px] text-zinc-400 pt-4">
                              <div class="flex items-center">
                                <p class="english">&copy; {{ getYear }} &nbsp;</p>
                                <h6>{{ $t('profile.name') }}</h6>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </footer>
                    </template>
                  </component>
                </Transition>
              </RouterView>
            </div>
            <!-- Main content ends -->

            <!-- Sidebar navigation starts -->
            <div v-if="layout.isMobile">
              <SheetContent
                v-if="currentSidebar === 'right'"
                class="p-0 w-[200px] bg-[#20202A] border-l-0"
                @closed="layout.toggleSidebar(false)"
              >
                <Sidebar
                  v-click-away="() => { layout.toggleSidebar(false) }"
                />
              </SheetContent>
            </div>

            <Sidebar
              v-else
              v-click-away="() => { layout.toggleSidebar(false) }"
            />
          <!-- Sidebar navigation ends -->
          </div>
        </div>
      </Sheet>

      <!-- Toaster starts -->
      <Toaster />
    <!-- Toaster ends -->
    </TooltipProvider>
  </section>
</template>

<style>
@use '@/sass/common.scss';

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}

[data-locale="np"] {
  h6:not(.english) {
    font-size: 16px;
  }
}
</style>
