import { UI_COPY } from '@/data/i18n'
import { CONTACT } from '@/data/portfolio'
import { useAppStore } from '@/stores/app'

export function useCopyEmail (): {
  copyEmail: () => Promise<void>
  } {
  const appStore = useAppStore()

  const copyEmail = async (): Promise<void> => {
    const message = UI_COPY[appStore.locale].hero.emailCopied
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT.email)
      } else if (typeof document !== 'undefined') {
        const input = document.createElement('input')
        input.value = CONTACT.email
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      appStore.showToast(message)
    } catch {
      appStore.showToast(CONTACT.email)
    }
  }

  return { copyEmail }
}
