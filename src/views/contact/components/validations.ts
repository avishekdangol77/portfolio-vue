import * as yup from 'yup'
import { t } from '@/i18n'

// Messages are functions, so they're looked up in the current language when shown
export default yup.object({
  name: yup.string().trim().required(() => t('contact.errors.name')),
  email: yup.string().trim()
    .required(() => t('contact.errors.email-required'))
    .email(() => t('contact.errors.email-invalid')),
  message: yup.string().trim().required(() => t('contact.errors.message')),
})
