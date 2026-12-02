import { defineStore } from 'pinia'
import { availableLocales } from '@/constants/profile/languages'
import type { LayoutStore } from './types'

/** Saved choice, unless that language has since been hidden (e.g. Nepali) */
const isAvailable = (locale: string | null): locale is string => availableLocales.some(language => language.locale === locale)
const savedLocale = localStorage.getItem('locale')

export default defineStore('layout', {
  state: (): LayoutStore => ({
    showingSidebar: false,
    locale: isAvailable(savedLocale) ? savedLocale : 'en-GB',
    currentBreakpoint: 'md',
    preloaderDone: false,
  }),
  getters: {
    isMobile(): boolean {
      return this.currentBreakpoint === 'xs' || this.currentBreakpoint === 'sm'
    },
  },
  actions: {
    toggleSidebar(show: boolean | null = null) {
      if (show !== null) this.showingSidebar = show
      else this.showingSidebar = !this.showingSidebar
    },
    changeLocale(locale: string) {
      this.locale = locale
      localStorage.setItem('locale', locale)
    },
    setBreakpoint(breakpoint: 'xs' | 'sm' | 'md' | 'lg' | 'xl') {
      this.currentBreakpoint = breakpoint
    },
  },
})
