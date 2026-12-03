import posthog from 'posthog-js'

const usePostHog = () => {
  posthog.init('phc_HWZOmnrXGL5hk7NYY1WOziyW4AIF1JxIfo2lGw83bXK', {
    api_host: 'https://eu.i.posthog.com',
    defaults: '2025-05-24',
    person_profiles: 'always',
    persistence: 'localStorage',
    // Don't record visits from local development
    opt_out_capturing_by_default: import.meta.env.DEV,
  })

  return { posthog }
}

export default usePostHog
