import { t } from '@/i18n'
import niit from '@/assets/certifications/NIIT.jpg'
import BBS from '@/assets/certifications/BBS.jpg'
import PGDiploma from '@/assets/certifications/PGDiploma.jpg'
import MSc from '@/assets/certifications/MSc.png'
import CCAI from '@/assets/certifications/ccai.pdf'

// Newest first. Same optional fields as work.ts (`showAsLatest`, `skills`, `projects`, `related`).
// `degree: true` marks qualifications; the newest one is shown in the sidebar.
export default [
  {
    id: 6,
    title: t('history.education.ccai.title'),
    institution: t('history.education.ccai.institution'),
    university: t('history.education.ccai.university'),
    duration: t('history.education.ccai.duration'),
    description: [
      t('history.education.ccai.description-1'),
      t('history.education.ccai.description-2'),
      t('history.education.ccai.description-3'),
    ],
    file: CCAI,
    skills: ['AI for Climate', 'Responsible AI', 'Python'],
  },
  {
    id: 5,
    title: t('history.education.msc-ai.title'),
    degree: true,
    university: t('history.education.msc-ai.university'),
    duration: t('history.education.msc-ai.duration'),
    description: [
      t('history.education.msc-ai.description-1'),
      t('history.education.msc-ai.description-2'),
      t('history.education.msc-ai.description-3'),
    ],
    file: MSc,
    skills: ['Python', 'R', 'PyTorch', 'TensorFlow', 'Scikit-Learn'],
    projects: ['skin-cancer-detection'],
    related: 'research-1', // The conference paper that came out of the dissertation
  },
  {
    id: 4,
    title: t('history.education.pg.title'),
    degree: true,
    institution: t('history.education.pg.institution'),
    university: t('history.education.pg.university'),
    duration: t('history.education.pg.duration'),
    description: [
      t('history.education.pg.description-1'),
      t('history.education.pg.description-2'),
      t('history.education.pg.description-3'),
    ],
    file: PGDiploma,
    skills: ['C', 'C++', 'JavaScript', 'PHP', 'MySQL'],
  },
  {
    id: 2,
    title: t('history.education.bbs.title'),
    degree: true,
    institution: t('history.education.bbs.institution'),
    university: t('history.education.bbs.university'),
    duration: t('history.education.bbs.duration'),
    description: [
      t('history.education.bbs.description-1'),
      t('history.education.bbs.description-2'),
    ],
    file: BBS,
  },
  {
    id: 1,
    title: t('history.education.swift.title'),
    institution: t('history.education.swift.institution'),
    university: t('history.education.swift.university'),
    duration: t('history.education.swift.duration'),
    description: [
      t('history.education.swift.description-1'),
      t('history.education.swift.description-2'),
    ],
    file: niit,
  },
]
