<template>
  <header class="site-header no-print">
    <nav :aria-label="t.nav.primaryNavAria" class="site-nav">
      <router-link class="brand" to="/">
        <span aria-hidden="true" class="brand-dot" />
        Dominik<span>.</span>Dörrier
      </router-link>

      <div class="nav-center">
        <router-link
          v-for="item in navItems"
          :key="item.label"
          :class="['nav-link', { active: item.isActive }]"
          :to="item.to"
        >
          {{ item.label }}
        </router-link>
      </div>

      <div class="nav-utils">
        <button
          :aria-label="t.nav.commandHint"
          class="util-btn cmd-btn"
          type="button"
          @click="appStore.openCommandPalette"
        >
          <span>{{ t.nav.commandHint }}</span>
          <kbd>⌘K</kbd>
        </button>

        <button
          :aria-label="t.nav.switchLanguageAria"
          class="util-btn"
          type="button"
          @click="appStore.toggleLocale"
        >
          {{ appStore.locale.toUpperCase() }}
        </button>

        <button
          :aria-label="appStore.theme === 'dark' ? t.nav.themeLight : t.nav.themeDark"
          class="util-btn icon-btn"
          :title="appStore.theme === 'dark' ? t.nav.themeLight : t.nav.themeDark"
          type="button"
          @click="appStore.toggleTheme"
        >
          <svg
            v-if="appStore.theme === 'dark'"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" stroke-linecap="round" />
          </svg>
          <svg
            v-else
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            viewBox="0 0 24 24"
          >
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <button
          v-if="appStore.theme === 'dark'"
          :aria-label="appStore.particleVisible ? t.nav.starsOn : t.nav.starsOff"
          :aria-pressed="appStore.particleVisible"
          :class="['util-btn', 'icon-btn', { muted: !appStore.particleVisible }]"
          :title="appStore.particleVisible ? t.nav.starsOn : t.nav.starsOff"
          type="button"
          @click="appStore.toggleParticles"
        >
          ✦
        </button>
      </div>

      <button
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria"
        class="navtoggle"
        type="button"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? t.nav.close : t.nav.menu }}
      </button>

      <div
        v-if="menuOpen"
        class="mobile-drawer"
        @click="onDrawerClick"
      >
        <router-link
          v-for="item in navItems"
          :key="`mob-${item.label}`"
          class="mobile-link"
          :to="item.to"
        >
          {{ item.label }}
        </router-link>

        <div class="mobile-actions">
          <button class="util-btn" type="button" @click="openPaletteFromMobile">
            ⌘K {{ t.nav.commandHint }}
          </button>
          <button class="util-btn" type="button" @click="appStore.toggleLocale">
            {{ appStore.locale === 'de' ? 'English (EN)' : 'Deutsch (DE)' }}
          </button>
          <button class="util-btn" type="button" @click="appStore.toggleTheme">
            {{ appStore.theme === 'dark' ? t.nav.themeLight : t.nav.themeDark }}
          </button>
          <button
            v-if="appStore.theme === 'dark'"
            class="util-btn"
            type="button"
            @click="appStore.toggleParticles"
          >
            ✦ {{ appStore.particleVisible ? t.nav.starsOn : t.nav.starsOff }}
          </button>
        </div>

        <div class="mobile-legal">
          <router-link class="legal-link" to="/impressum">Impressum</router-link>
          <router-link class="legal-link" to="/datenschutz">Datenschutz</router-link>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useRoute } from 'vue-router'
  import { useI18n } from '@/composables/useI18n'
  import { useAppStore } from '@/stores/app'

  const appStore = useAppStore()
  const route = useRoute()
  const { t } = useI18n()
  const menuOpen = ref(false)

  interface NavItem {
    label: string
    to: string | { path: string; hash: string }
    isActive: boolean
  }

  const navItems = computed<NavItem[]>(() => [
    {
      label: t.value.nav.work,
      to: { path: '/', hash: '#projects' },
      isActive: route.path === '/' && route.hash === '#projects',
    },
    {
      label: t.value.nav.about,
      to: { path: '/', hash: '#about' },
      isActive: route.path === '/' && route.hash === '#about',
    },
    {
      label: t.value.nav.skills,
      to: { path: '/', hash: '#skills' },
      isActive: route.path === '/' && route.hash === '#skills',
    },
    {
      label: t.value.nav.cv,
      to: '/cv',
      isActive: route.path === '/cv',
    },
    {
      label: t.value.nav.contact,
      to: { path: '/', hash: '#contact' },
      isActive: route.path === '/' && route.hash === '#contact',
    },
  ])

  const onDrawerClick = (e: MouseEvent): void => {
    if ((e.target as HTMLElement).tagName === 'A') {
      menuOpen.value = false
    }
  }

  const openPaletteFromMobile = (): void => {
    menuOpen.value = false
    appStore.openCommandPalette()
  }
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 14px;
  left: 0;
  right: 0;
  z-index: 60;
  padding: 0 28px;
  pointer-events: none;
}

.site-nav {
  pointer-events: auto;
  max-width: 1064px;
  margin: 0 auto;
  padding: 10px 14px 10px 18px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
  border-radius: 16px;
  background: var(--surface-elevated);
  backdrop-filter: blur(16px);
  border: 1px solid var(--hairline);
  box-shadow: var(--shadow-card);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.015em;
  font-size: 0.98rem;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
}

.brand-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aurora-teal);
  box-shadow: 0 0 10px var(--aurora-teal);
}

.brand span:last-child {
  color: var(--signal);
}

.nav-center {
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ink-dim);
  padding: 7px 11px;
  border-radius: 9px;
  transition: color 0.18s, background 0.18s;
}

.nav-link:hover,
.nav-link.active {
  color: var(--ink);
  background: var(--signal-soft);
}

.nav-utils {
  display: flex;
  align-items: center;
  gap: 6px;
}

.util-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ink-dim);
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 9px;
  padding: 7px 10px;
  cursor: pointer;
  transition: color 0.18s, border-color 0.18s, background 0.18s;
}

.util-btn:hover,
.util-btn:focus-visible {
  color: var(--ink);
  border-color: var(--signal);
  background: var(--signal-soft);
  outline: none;
}

.util-btn.muted {
  opacity: 0.55;
}

.icon-btn {
  width: 34px;
  height: 32px;
  padding: 0;
  justify-content: center;
}

.icon-btn svg {
  width: 15px;
  height: 15px;
}

.cmd-btn kbd {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  padding: 1px 5px;
  border-radius: 5px;
  border: 1px solid var(--hairline);
  color: var(--ink-faint);
}

.navtoggle {
  display: none;
}

.mobile-drawer {
  display: none;
}

@media (max-width: 920px) {
  .site-header {
    top: 10px;
  }

  .nav-center,
  .nav-utils {
    display: none;
  }

  .navtoggle {
    display: inline-flex;
    margin-left: auto;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink);
    background: var(--panel);
    border: 1px solid var(--hairline);
    border-radius: 9px;
    padding: 7px 12px;
    cursor: pointer;
  }

  .mobile-drawer {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    padding: 16px;
    border-radius: 16px;
    background: var(--surface-elevated);
    backdrop-filter: blur(18px);
    border: 1px solid var(--hairline-strong);
    box-shadow: var(--shadow-card);
  }

  .mobile-link {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-decoration: none;
    color: var(--ink);
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--panel);
    border: 1px solid var(--hairline);
  }

  .mobile-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 4px;
  }

  .mobile-legal {
    display: flex;
    gap: 16px;
    padding-top: 10px;
    margin-top: 4px;
    border-top: 1px solid var(--hairline);
  }

  .legal-link {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-decoration: none;
    color: var(--ink-dim);
  }
}

@media (max-width: 600px) {
  .site-header {
    padding: 0 18px;
  }
}
</style>
