import { defineStore } from 'pinia'

export type ThemeMode = 'dark' | 'light'
export type Locale = 'de' | 'en'

const THEME_STORAGE_KEY = 'portfolio:theme'
const LOCALE_STORAGE_KEY = 'portfolio:locale'
const PARTICLES_STORAGE_KEY = 'localParticles'

function safeGetStorage (key: string): string | null {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return null
  }
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSetStorage (key: string, value: string): void {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return
  }
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function detectInitialTheme (): ThemeMode {
  const stored = safeGetStorage(THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') {
    return stored
  }
  return 'dark'
}

function detectInitialLocale (): Locale {
  const stored = safeGetStorage(LOCALE_STORAGE_KEY)
  if (stored === 'de' || stored === 'en') {
    return stored
  }
  if (typeof navigator !== 'undefined' && typeof navigator.language === 'string') {
    return navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
  }
  return 'en'
}

function applyThemeToDom (theme: ThemeMode): void {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.theme = theme
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'light' ? '#f5f7fc' : '#060811')
  }
}

function applyLocaleToDom (locale: Locale): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale
}

let toastTimer: ReturnType<typeof setTimeout> | undefined

export const useAppStore = defineStore('app', {
  state: () => ({
    // Stars are on by default; only an explicit opt-out disables them.
    particleVisible: safeGetStorage(PARTICLES_STORAGE_KEY) !== 'false',
    theme: detectInitialTheme(),
    locale: detectInitialLocale(),
    commandPaletteOpen: false,
    activeSkillFilter: null as string | null,
    toastMessage: null as string | null,
  }),
  actions: {
    initPreferences (): void {
      applyThemeToDom(this.theme)
      applyLocaleToDom(this.locale)
    },
    toggleParticles (): void {
      this.particleVisible = !this.particleVisible
      safeSetStorage(PARTICLES_STORAGE_KEY, this.particleVisible.toString())
    },
    setTheme (theme: ThemeMode): void {
      this.theme = theme
      safeSetStorage(THEME_STORAGE_KEY, theme)
      applyThemeToDom(theme)
    },
    toggleTheme (): void {
      this.setTheme(this.theme === 'dark' ? 'light' : 'dark')
    },
    setLocale (locale: Locale): void {
      this.locale = locale
      safeSetStorage(LOCALE_STORAGE_KEY, locale)
      applyLocaleToDom(locale)
    },
    toggleLocale (): void {
      this.setLocale(this.locale === 'de' ? 'en' : 'de')
    },
    openCommandPalette (): void {
      this.commandPaletteOpen = true
    },
    closeCommandPalette (): void {
      this.commandPaletteOpen = false
    },
    toggleCommandPalette (): void {
      this.commandPaletteOpen = !this.commandPaletteOpen
    },
    setActiveSkillFilter (skill: string | null): void {
      this.activeSkillFilter = this.activeSkillFilter === skill ? null : skill
    },
    showToast (message: string): void {
      this.toastMessage = message
      if (toastTimer) {
        clearTimeout(toastTimer)
      }
      toastTimer = setTimeout(() => {
        this.toastMessage = null
      }, 2400)
    },
  },
})
