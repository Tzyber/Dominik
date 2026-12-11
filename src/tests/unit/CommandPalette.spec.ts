import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import CommandPalette from '@/components/CommandPalette.vue'
import { useAppStore } from '@/stores/app'

const makeTestRouter = (): ReturnType<typeof createRouter> =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/cv', component: { template: '<div />' } },
      { path: '/projects/:slug', component: { template: '<div />' } },
    ],
  })

describe('CommandPalette.vue', () => {
  let wrapper: VueWrapper | null = null

  beforeEach(() => {
    setActivePinia(createPinia())
    const store = useAppStore()
    store.setLocale('en')
    store.setTheme('dark')
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = null
  })

  it('opens via store, filters commands by search query, and switches theme/locale', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    const store = useAppStore()
    wrapper = mount(CommandPalette, {
      global: {
        plugins: [router],
        stubs: {
          Teleport: true,
        },
      },
    })

    expect(wrapper.find('.palette-dialog').exists()).toBe(false)

    store.openCommandPalette()
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.palette-dialog').exists()).toBe(true)

    const input = wrapper.find('.palette-input')
    await input.setValue('Protium')
    const items = wrapper.findAll('.palette-item')
    expect(items.length).toBe(1)
    expect(items[0].text()).toContain('Protium')

    await input.setValue('theme')
    const themeItems = wrapper.findAll('.palette-item')
    expect(themeItems.length).toBe(1)
    await themeItems[0].trigger('click')

    expect(store.theme).toBe('light')
    expect(store.commandPaletteOpen).toBe(false)

    store.openCommandPalette()
    await wrapper.vm.$nextTick()
    await wrapper.find('.palette-input').setValue('language')
    await wrapper.find('.palette-item').trigger('click')

    expect(store.locale).toBe('de')
  })
})
