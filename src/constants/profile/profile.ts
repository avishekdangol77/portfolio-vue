import {
  faGithub, faGoogleScholar, faInstagram, faLinkedin, faOrcid,
} from '@fortawesome/free-brands-svg-icons'
import type { Language, StackGroup, Social } from './types'

const LANGUAGES: Array<Language> = [
  { label: 'nepali', level: 'native' },
  { label: 'english', level: 'fluent' },
]

const STACK: Array<StackGroup> = [
  {
    key: 'ml',
    items: [
      'PyTorch', 'TensorFlow', 'Scikit-Learn', 'Computer Vision', 'NLP',
      'Explainable AI', 'Vector Databases', 'Semantic Search',
    ],
  },
  {
    key: 'data',
    items: [
      'R', 'Time Series', 'Bootstrapping', 'Geospatial Analysis', 'Apache Airflow',
      'PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j',
    ],
  },
  {
    key: 'web',
    items: [
      'Laravel', 'Vue', 'React', 'Node / Express', 'REST APIs', 'WebSockets',
      'Tailwind CSS', 'shadcn', 'Git',
    ],
  },
]

// Order matters: shown left to right in the sidebar footer
const SOCIALS: Array<Social> = [
  {
    id: 'dangolavishek',
    name: 'LinkedIn',
    icon: faLinkedin,
    url: 'https://www.linkedin.com/in/dangolavishek',
  },
  {
    id: 'avishekdangol',
    name: 'GitHub',
    icon: faGithub,
    url: 'https://github.com/avishekdangol',
  },
  {
    id: 'Avishek Dangol',
    name: 'Google Scholar',
    icon: faGoogleScholar,
    url: 'https://scholar.google.com/citations?user=nX2Fm5EAAAAJ&hl=en',
  },
  {
    id: '0009-0002-4774-8027',
    name: 'ORCID',
    icon: faOrcid,
    url: 'https://orcid.org/0009-0002-4774-8027',
  },
  {
    id: '@avishekdangol',
    name: 'Instagram',
    icon: faInstagram,
    url: 'https://www.instagram.com/avishekdangol',
  },
]

export default {
  LANGUAGES,
  STACK,
  SOCIALS,
}
