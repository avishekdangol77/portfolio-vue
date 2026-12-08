import { t } from '@/i18n'
import covidIcon from '@/assets/icons/lockdown.png'

/**
 * Everything I've done, newest first.
 * Set `showAsLatest: true` on an entry to feature it under "Recent highlights" in the sidebar.
 * Optional: `skills` (shown as tags), `projects` (portfolio project keys, linked from the card),
 * `related` (the id of another card on the History page), `recommendation` (a letter's id; its card on the
 * homepage links back here) and `milestone` (a compact marker, not a card).
 */
export default [
  {
    id: 8,
    title: t('history.work.gec.title'),
    position: t('history.work.gec.position'),
    duration: t('history.work.gec.duration'),
    description: [
      t('history.work.gec.description-1'),
      t('history.work.gec.description-2'),
      t('history.work.gec.description-3'),
    ],
    recommendation: 1, // Recommendation id
    projects: ['global-english-campus', 'workzone', 'datablock-ai'],
    showAsLatest: true, // Featured under "Recent highlights" in the sidebar
  },
  {
    id: 9,
    title: t('history.work.live.title'),
    position: t('history.work.live.position'),
    duration: t('history.work.live.duration'),
    description: [
      t('history.work.live.description-1'),
      t('history.work.live.description-2'),
      t('history.work.live.description-3'),
    ],
    recommendation: 4, // Recommendation id
    skills: ['Python', 'Apache Airflow', 'Google Cloud Platform', 'ETL'],
  },
  {
    id: 1,
    title: t('history.work.grw.title'),
    position: t('history.work.grw.position'),
    duration: t('history.work.grw.duration'),
    description: [
      t('history.work.grw.description-1'),
      t('history.work.grw.description-2'),
      t('history.work.grw.description-3'),
      t('history.work.grw.description-4'),
    ],
  },
  {
    id: 7,
    title: t('history.work.apa.title'),
    position: t('history.work.apa.position'),
    duration: t('history.work.apa.duration'),
    description: [
      t('history.work.apa.description-1'),
      t('history.work.apa.description-2'),
      t('history.work.apa.description-3'),
      t('history.work.apa.description-4'),
    ],
    recommendation: 2, // Recommendation id
    projects: ['asian-population-association'],
  },
  {
    id: 2,
    title: t('history.work.autonomous.title'),
    position: t('history.work.autonomous.position'),
    duration: t('history.work.autonomous.duration'),
    description: [
      t('history.work.autonomous.description-1'),
      t('history.work.autonomous.description-2'),
      t('history.work.autonomous.description-3'),
    ],
  },
  {
    id: 3,
    title: t('history.work.covid.title'),
    position: t('history.work.covid.position'),
    duration: t('history.work.covid.duration'),
    icon: covidIcon,
    milestone: true,
  },
  {
    id: 4,
    title: t('history.work.ics.title'),
    position: t('history.work.ics.position'),
    duration: t('history.work.ics.duration'),
    description: [
      t('history.work.ics.description-1'),
      t('history.work.ics.description-2'),
      t('history.work.ics.description-3'),
    ],
  },
  {
    id: 5,
    title: t('history.work.freelance.title'),
    position: t('history.work.freelance.position'),
    duration: t('history.work.freelance.duration'),
    description: [
      t('history.work.freelance.description-1'),
      t('history.work.freelance.description-2'),
    ],
  },
  {
    id: 6,
    title: t('history.work.dbros.title'),
    position: t('history.work.dbros.position'),
    duration: t('history.work.dbros.duration'),
    description: [
      t('history.work.dbros.description-1'),
    ],
  },
]
