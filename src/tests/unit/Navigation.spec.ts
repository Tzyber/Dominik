import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import { useAppStore } from '@/stores/app'

const makeTestRouter = (): ReturnType<typeof createRouter> =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/cv', component: { template: '<div />' } },
      { path: '/impressum', component: { template: '<div />' } },
      { path: '/datenschutz', component: { template: '<div />' } },
    ],
  })

describe('Navigation.vue', () => {
  let wrapper: VueWrapper | null = null

  beforeEach(() => {
    setActivePinia(createPinia())
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = null
  })

  it('renders localized aria-labels in DE and EN and toggles mobile drawer', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    const store = useAppStore()
    store.setLocale('de')

    wrapper = mount(Navigation, {
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.find('nav.site-nav').attributes('aria-label')).toBe('Hauptnavigation')
    expect(wrapper.find('.navtoggle').attributes('aria-label')).toBe('Menü öffnen')
    expect(wrapper.find('.navtoggle').attributes('aria-expanded')).toBe('false')
    expect(wrapper.find('.nav-utils button[aria-label="Sprache auf Englisch wechseln"]').exists()).toBe(true)

    await wrapper.find('.navtoggle').trigger('click')
    expect(wrapper.find('.mobile-drawer').exists()).toBe(true)
    expect(wrapper.find('.navtoggle').attributes('aria-label')).toBe('Menü schließen')
    expect(wrapper.find('.navtoggle').attributes('aria-expanded')).toBe('true')

    store.setLocale('en')
    await wrapper.vm.$nextTick()

    expect(wrapper.find('nav.site-nav').attributes('aria-label')).toBe('Primary navigation')
    expect(wrapper.find('.navtoggle').attributes('aria-label')).toBe('Close menu')
    expect(wrapper.find('.nav-utils button[aria-label="Switch language to German"]').exists()).toBe(true)

    await wrapper.find('.navtoggle').trigger('click')
    expect(wrapper.find('.mobile-drawer').exists()).toBe(false)
    expect(wrapper.find('.navtoggle').attributes('aria-label')).toBe('Open menu')
  })
})
