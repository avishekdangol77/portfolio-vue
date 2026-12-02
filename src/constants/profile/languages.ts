import type { Locale } from './types'

const locales: Array<Locale> = [
  {
    label: 'English',
    lang: 'EN',
    locale: 'en-GB',
  },
  {
    label: 'Nepali',
    lang: 'NP',
    locale: 'np',
    // Hidden for now: the newer pages and sidebar aren't translated yet
    hidden: true,
  },
]

/** Languages offered in the switcher */
export const availableLocales = locales.filter(language => !language.hidden)

export default locales
