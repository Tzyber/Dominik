<template>
  <Starfield v-if="appStore.particleVisible && appStore.theme === 'dark'" />
  <Navigation />
  <main>
    <router-view />
  </main>
  <Footer />
  <CommandPalette />
  <ToastBanner />
</template>

<script lang="ts" setup>
  import { onMounted, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import CommandPalette from '@/components/CommandPalette.vue'
  import Footer from '@/components/Footer.vue'
  import Navigation from '@/components/Navigation.vue'
  import Starfield from '@/components/Starfield.vue'
  import ToastBanner from '@/components/ToastBanner.vue'
  import { UI_COPY } from '@/data/i18n'
  import { FEATURED_PROJECTS } from '@/data/portfolio'
  import { useAppStore } from '@/stores/app'

  const DEFAULT_TITLE = 'Dominik Dörrier — Web & Systems Developer (TypeScript · Vue · Rust)'

  const appStore = useAppStore()
  const route = useRoute()

  const resolvePageTitle = (): string => {
    const locale = appStore.locale
    const path = route.path

    if (path === '/') {
      return DEFAULT_TITLE
    }
    if (path === '/cv') {
      return locale === 'de' ? 'Lebenslauf — Dominik Dörrier' : 'CV — Dominik Dörrier'
    }
    if (path === '/impressum') {
      return 'Impressum — Dominik Dörrier'
    }
    if (path === '/datenschutz') {
      return 'Datenschutz — Dominik Dörrier'
    }

    const projectMatch = /^\/projects\/([^/]+)\/?$/.exec(path)
    if (projectMatch) {
      const slug = decodeURIComponent(projectMatch[1])
      const project = FEATURED_PROJECTS.find(item => item.slug === slug)
      if (project) {
        return `${project.title} — Case Study · Dominik Dörrier`
      }
      return `${UI_COPY[locale].caseStudy.notFoundTitle} — Dominik Dörrier`
    }

    return `404 — ${UI_COPY[locale].notFound.title} · Dominik Dörrier`
  }

  const updateDocumentTitle = (): void => {
    if (typeof document === 'undefined') return
    document.title = resolvePageTitle()
  }

  watch(
    (): [string, string] => [route.path, appStore.locale],
    updateDocumentTitle,
    { immediate: true },
  )

  onMounted(() => {
    appStore.initPreferences()
  })
</script>
