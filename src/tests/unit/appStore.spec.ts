import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useAppStore } from '@/stores/app'

describe('useAppStore DOM preference sync', () => {
  let metaTheme: HTMLMetaElement | null = null

  beforeEach(() => {
    setActivePinia(createPinia())
    metaTheme = document.createElement('meta')
    metaTheme.setAttribute('name', 'theme-color')
    metaTheme.setAttribute('content', '#060811')
    document.head.appendChild(metaTheme)
  })

  afterEach(() => {
    metaTheme?.remove()
    metaTheme = null
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.removeAttribute('lang')
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      try {
        window.localStorage.clear()
      } catch {
        // Ignore environments without mutable localStorage
      }
    }
  })

  it('updates data-theme and meta[name="theme-color"] across dark and light modes', () => {
    const store = useAppStore()
    store.initPreferences()

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(metaTheme?.getAttribute('content')).toBe('#060811')

    store.setTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(metaTheme?.getAttribute('content')).toBe('#f5f7fc')

    store.toggleTheme()
    expect(store.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(metaTheme?.getAttribute('content')).toBe('#060811')
  })

  it('updates documentElement.lang when changing locale', () => {
    const store = useAppStore()
    store.setLocale('de')
    expect(document.documentElement.lang).toBe('de')

    store.toggleLocale()
    expect(store.locale).toBe('en')
    expect(document.documentElement.lang).toBe('en')
  })
})
