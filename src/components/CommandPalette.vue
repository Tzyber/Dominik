<template>
  <Teleport to="body">
    <Transition name="palette-fade">
      <div
        v-if="appStore.commandPaletteOpen"
        class="palette-backdrop no-print"
        role="presentation"
        @click.self="close"
      >
        <div
          ref="dialogRef"
          aria-labelledby="cmd-palette-title"
          aria-modal="true"
          class="palette-dialog"
          role="dialog"
        >
          <span id="cmd-palette-title" class="sr-only">{{ t.nav.commandHint }}</span>

          <div class="palette-search">
            <svg
              aria-hidden="true"
              class="search-icon"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" stroke-linecap="round" />
            </svg>
            <input
              ref="inputRef"
              v-model="query"
              autocomplete="off"
              class="palette-input"
              :placeholder="t.palette.placeholder"
              spellcheck="false"
              type="text"
              @keydown="onInputKeydown"
            >
            <button
              :aria-label="t.palette.hintClose"
              class="kbd-esc"
              type="button"
              @click="close"
            >
              ESC
            </button>
          </div>

          <div v-if="filteredItems.length === 0" class="palette-empty">
            {{ t.palette.empty }}
          </div>

          <div v-else class="palette-list" role="listbox">
            <template v-for="group in groupedItems" :key="group.label">
              <div class="palette-group">{{ group.label }}</div>
              <button
                v-for="item in group.items"
                :key="item.id"
                :aria-selected="flatIndex(item.id) === selectedIndex"
                :class="['palette-item', { active: flatIndex(item.id) === selectedIndex }]"
                role="option"
                type="button"
                @click="execute(item)"
                @mouseenter="selectedIndex = flatIndex(item.id)"
              >
                <span class="item-badge">{{ item.badge }}</span>
                <span class="item-label">{{ item.label }}</span>
                <span v-if="item.hint" class="item-hint">{{ item.hint }}</span>
              </button>
            </template>
          </div>

          <div class="palette-footer">
            <span><kbd>↑↓</kbd> {{ t.palette.hintMove }}</span>
            <span><kbd>↵</kbd> {{ t.palette.hintSelect }}</span>
            <span><kbd>ESC</kbd> {{ t.palette.hintClose }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
  import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import { useCopyEmail } from '@/composables/useCopyEmail'
  import { useI18n } from '@/composables/useI18n'
  import { CONTACT } from '@/data/portfolio'
  import { useAppStore } from '@/stores/app'

  interface PaletteItem {
    id: string
    group: string
    badge: string
    label: string
    hint?: string
    keywords: string
    run: () => void | Promise<void>
  }

  const appStore = useAppStore()
  const router = useRouter()
  const { t } = useI18n()
  const { copyEmail } = useCopyEmail()

  const query = ref('')
  const selectedIndex = ref(0)
  const inputRef = ref<HTMLInputElement | null>(null)
  const dialogRef = ref<HTMLDivElement | null>(null)

  const close = (): void => {
    appStore.closeCommandPalette()
  }

  const navigateToHash = async (hash: string): Promise<void> => {
    close()
    await router.push({ path: '/', hash })
  }

  const navigateToPath = async (path: string): Promise<void> => {
    close()
    await router.push(path)
  }

  const allItems = computed<PaletteItem[]>(() => {
    const copy = t.value.palette
    const items: PaletteItem[] = [
      {
        id: 'nav-work',
        group: copy.groupNavigate,
        badge: '01',
        label: copy.actionWork,
        hint: '#projects',
        keywords: 'work projects projekte case study',
        run: () => navigateToHash('#projects'),
      },
      {
        id: 'nav-about',
        group: copy.groupNavigate,
        badge: '02',
        label: copy.actionAbout,
        hint: '#about',
        keywords: 'about timeline werdegang wuppertal',
        run: () => navigateToHash('#about'),
      },
      {
        id: 'nav-skills',
        group: copy.groupNavigate,
        badge: '03',
        label: copy.actionSkills,
        hint: '#skills',
        keywords: 'skills stack typescript vue rust',
        run: () => navigateToHash('#skills'),
      },
      {
        id: 'nav-contact',
        group: copy.groupNavigate,
        badge: '04',
        label: copy.actionContact,
        hint: '#contact',
        keywords: 'contact kontakt email',
        run: () => navigateToHash('#contact'),
      },
      {
        id: 'nav-home',
        group: copy.groupNavigate,
        badge: '⌂',
        label: copy.actionHome,
        hint: '/',
        keywords: 'home start top hero',
        run: () => navigateToHash('#home'),
      },
      {
        id: 'nav-cv',
        group: copy.groupNavigate,
        badge: 'CV',
        label: copy.actionCv,
        hint: '/cv',
        keywords: 'cv lebenslauf resume pdf bewerbung',
        run: () => navigateToPath('/cv'),
      },
      {
        id: 'case-protium',
        group: copy.groupCaseStudies,
        badge: 'P-01',
        label: 'Protium — Linux Proton Manager (Rust + Tauri + Vue)',
        hint: '/projects/protium',
        keywords: 'protium steam proton rust tauri linux',
        run: () => navigateToPath('/projects/protium'),
      },
      {
        id: 'case-crashmon',
        group: copy.groupCaseStudies,
        badge: 'P-02',
        label: 'Crashmon — systemd Crash Daemon (Rust + egui)',
        hint: '/projects/crashmon',
        keywords: 'crashmon systemd journald rust egui linux crash',
        run: () => navigateToPath('/projects/crashmon'),
      },
      {
        id: 'act-email',
        group: copy.groupActions,
        badge: '@',
        label: copy.actionCopyEmail,
        hint: CONTACT.email,
        keywords: 'copy email mail kontakt',
        run: async (): Promise<void> => {
          close()
          await copyEmail()
        },
      },
      {
        id: 'act-github',
        group: copy.groupActions,
        badge: 'GH',
        label: copy.actionGithub,
        hint: 'github.com/Tzyber',
        keywords: 'github code repo tzyber',
        run: (): void => {
          close()
          if (typeof window !== 'undefined') {
            window.open(CONTACT.github, '_blank', 'noopener')
          }
        },
      },
      {
        id: 'act-theme',
        group: copy.groupActions,
        badge: '◐',
        label: copy.actionToggleTheme,
        hint: appStore.theme === 'dark' ? 'Dark → Light' : 'Light → Dark',
        keywords: 'theme dark light blueprint space mode',
        run: (): void => {
          appStore.toggleTheme()
          close()
        },
      },
      {
        id: 'act-locale',
        group: copy.groupActions,
        badge: appStore.locale.toUpperCase(),
        label: copy.actionToggleLocale,
        hint: appStore.locale === 'de' ? 'DE → EN' : 'EN → DE',
        keywords: 'language sprache deutsch english de en',
        run: (): void => {
          appStore.toggleLocale()
          close()
        },
      },
    ]

    if (appStore.theme === 'dark') {
      items.push({
        id: 'act-stars',
        group: copy.groupActions,
        badge: '✦',
        label: copy.actionToggleStars,
        hint: appStore.particleVisible ? 'ON → OFF' : 'OFF → ON',
        keywords: 'stars sterne particles starfield',
        run: (): void => {
          appStore.toggleParticles()
          close()
        },
      })
    }

    return items
  })

  const filteredItems = computed<PaletteItem[]>(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return allItems.value
    return allItems.value.filter(item =>
      `${item.label} ${item.keywords} ${item.hint ?? ''}`.toLowerCase().includes(q)
    )
  })

  const groupedItems = computed<Array<{ label: string; items: PaletteItem[] }>>(() => {
    const groups: Array<{ label: string; items: PaletteItem[] }> = []
    for (const item of filteredItems.value) {
      const existing = groups.find(g => g.label === item.group)
      if (existing) {
        existing.items.push(item)
      } else {
        groups.push({ label: item.group, items: [item] })
      }
    }
    return groups
  })

  const flatIndex = (id: string): number =>
    filteredItems.value.findIndex(item => item.id === id)

  const execute = (item: PaletteItem): void => {
    void item.run()
  }

  const onInputKeydown = (e: KeyboardEvent): void => {
    const list = filteredItems.value
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    if (list.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      selectedIndex.value = (selectedIndex.value + 1) % list.length
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      selectedIndex.value = (selectedIndex.value - 1 + list.length) % list.length
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const target = list[selectedIndex.value]
      if (target) execute(target)
    }
  }

  const onGlobalKeydown = (e: KeyboardEvent): void => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      appStore.toggleCommandPalette()
    } else if (e.key === 'Escape' && appStore.commandPaletteOpen) {
      e.preventDefault()
      close()
    }
  }

  watch(filteredItems, items => {
    if (selectedIndex.value >= items.length) {
      selectedIndex.value = 0
    }
  })

  watch(() => appStore.commandPaletteOpen, async isOpen => {
    if (isOpen) {
      query.value = ''
      selectedIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  })

  onMounted(() => {
    window.addEventListener('keydown', onGlobalKeydown)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', onGlobalKeydown)
  })
</script>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

.palette-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background: rgba(4, 6, 14, 0.68);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: min(14vh, 110px) 16px 24px;
}

.palette-dialog {
  width: min(620px, 100%);
  background: var(--surface-elevated);
  border: 1px solid var(--hairline-strong);
  border-radius: 18px;
  box-shadow: 0 32px 80px -20px rgba(0, 0, 0, 0.72);
  overflow: hidden;
}

.palette-search {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 18px;
  border-bottom: 1px solid var(--hairline);
}

.search-icon {
  width: 18px;
  height: 18px;
  color: var(--signal);
  flex-shrink: 0;
}

.palette-input {
  flex: 1;
  background: transparent;
  border: 0;
  outline: none;
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 0.96rem;
}

.palette-input::placeholder {
  color: var(--ink-faint);
}

.kbd-esc {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-faint);
  background: transparent;
  border: 1px solid var(--hairline);
  border-radius: 6px;
  padding: 3px 7px;
  cursor: pointer;
}

.palette-list {
  max-height: min(56vh, 420px);
  overflow-y: auto;
  padding: 10px;
}

.palette-group {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--ink-faint);
  padding: 10px 10px 6px;
}

.palette-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 0;
  background: transparent;
  color: var(--ink);
  text-align: left;
  cursor: pointer;
  font-family: var(--font-body);
  font-size: 0.9rem;
  transition: background 0.14s, color 0.14s;
}

.palette-item.active,
.palette-item:hover {
  background: var(--signal-soft);
}

.item-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--signal);
  background: var(--signal-soft);
  border: 1px solid var(--hairline);
  border-radius: 6px;
  min-width: 34px;
  text-align: center;
  padding: 3px 6px;
  flex-shrink: 0;
}

.item-label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-hint {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-faint);
  flex-shrink: 0;
}

.palette-empty {
  padding: 36px 20px;
  text-align: center;
  color: var(--ink-dim);
  font-size: 0.92rem;
}

.palette-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 10px 18px;
  border-top: 1px solid var(--hairline);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-faint);
}

.palette-footer kbd {
  border: 1px solid var(--hairline);
  border-radius: 4px;
  padding: 1px 5px;
  margin-right: 4px;
  color: var(--ink-dim);
}

.palette-fade-enter-active,
.palette-fade-leave-active {
  transition: opacity 0.16s ease;
}

.palette-fade-enter-from,
.palette-fade-leave-to {
  opacity: 0;
}
</style>
