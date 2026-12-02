import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import usePostHog from '@/composables/usePostHog'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// PostHog's `defaults` config captures $pageview / $pageleave on route changes automatically
usePostHog()

export default router
