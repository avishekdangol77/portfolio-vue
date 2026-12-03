import { t } from '@/i18n'
import IEEEPresentationCertificate from '@/assets/certifications/ieee-70421-paper-presentation.pdf'

/**
 * Research, publications and talks, newest first.
 * Set `showAsLatest: true` to feature an entry under "Recent highlights" in the sidebar
 * (the same flag works in work.ts and education.ts).
 */
export default [
  {
    id: 1,
    title: t('history.research.ieee-idicaihei-2026.title'),
    position: t('history.research.ieee-idicaihei-2026.position'),
    duration: t('history.research.ieee-idicaihei-2026.duration'),
    description: [
      t('history.research.ieee-idicaihei-2026.description-1'),
      t('history.research.ieee-idicaihei-2026.description-2'),
      t('history.research.ieee-idicaihei-2026.description-3'),
      t('history.research.ieee-idicaihei-2026.description-4'),
      t('history.research.ieee-idicaihei-2026.description-5'),
    ],
    file: IEEEPresentationCertificate,
    showAsLatest: true,
    skills: ['CNN', 'Explainable AI', 'LLMs'],
    projects: ['skin-cancer-detection'],
    related: 'education-5', // The MSc it builds on
  },
]
