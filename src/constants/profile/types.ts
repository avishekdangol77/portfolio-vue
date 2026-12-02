import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

export interface Language {
  label: string, // i18n key under `languages`
  level: 'native' | 'fluent' | 'conversational', // i18n key under `sidebar.levels`
}

export interface StackGroup {
  key: string, // i18n key under `sidebar.stack-groups`
  items: Array<string>, // tool / technique names, shown as-is in every locale
}

export interface Social {
  id: string,
  name: string,
  icon: IconDefinition,
  url: string,
}

export interface Locale {
  label: string,
  lang: string,
  locale: string,
  /** Hidden from the language switcher (translations kept for later) */
  hidden?: boolean,
}
