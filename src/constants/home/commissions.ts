import wz from '@/assets/images/commissions/wz.svg'
import gec from '@/assets/images/commissions/gec.png'
import autonomous from '@/assets/images/commissions/autonomous.png'
import apa from '@/assets/images/commissions/apa.png'
import dbai from '@/assets/images/commissions/dbai.png'
import dbros from '@/assets/images/commissions/dbros.png'
import grw from '@/assets/images/commissions/grw.jpg'
import liveDigital from '@/assets/images/commissions/live-digital.jpeg'
import tu from '@/assets/images/commissions/tu.png'
import type { Commission } from './types'

const commissions: Array<Commission> = [
  {
    id: 7,
    name: 'DataBlock AI',
    logo: dbai,
    url: 'https://datablockai.com',
  },
  {
    id: 8,
    name: 'Live Digital',
    logo: liveDigital,
    url: 'https://live-digital.co.uk',
  },
  {
    id: 1,
    name: 'Workzone1',
    logo: wz,
    url: 'https://workzone1.com',
  },
  {
    id: 2,
    name: 'Global English Campus',
    logo: gec,
    url: 'https://globalenglishcampus.com',
  },
  {
    id: 3,
    name: 'Asian Population Association',
    logo: apa,
  },
  {
    id: 9,
    name: 'Tribhuvan University',
    logo: tu,
    url: 'https://tu.edu.np',
  },
  {
    id: 6,
    name: 'Grass Roots Web (GRW)',
    logo: grw,
  },
  {
    id: 4,
    name: 'Autonomous Technology',
    logo: autonomous,
  },
  {
    id: 5,
    name: 'DBROS Technology',
    logo: dbros,
  },
]

export default commissions
