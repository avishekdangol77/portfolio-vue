import { createRouter, createWebHistory } from 'vue-router'
import usePostHog from '@/composables/usePostHog'
import routes from './routes'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// PostHog's `defaults` config captures $pageview / $pageleave on route changes automatically
usePostHog()

export default router
