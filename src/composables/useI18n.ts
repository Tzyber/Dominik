import { computed, type ComputedRef } from 'vue'
import { UI_COPY, type UiCopy } from '@/data/i18n'
import type { Locale, LocalizedString } from '@/data/types'
import { useAppStore } from '@/stores/app'

export function useI18n (): {
  locale: ComputedRef<Locale>
  t: ComputedRef<UiCopy>
  l: (value: LocalizedString) => string
  } {
  const appStore = useAppStore()
  const locale = computed<Locale>(() => appStore.locale)
  const t = computed<UiCopy>(() => UI_COPY[appStore.locale])
  const l = (value: LocalizedString): string => value[appStore.locale]

  return { locale, t, l }
}
