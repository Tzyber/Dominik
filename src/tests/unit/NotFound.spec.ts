import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import NotFoundPage from '@/pages/[...path].vue'
import { useAppStore } from '@/stores/app'

const makeTestRouter = (): ReturnType<typeof createRouter> =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/cv', component: { template: '<div />' } },
      { path: '/:path(.*)', component: NotFoundPage },
    ],
  })

describe('NotFound ([...path].vue)', () => {
  let wrapper: VueWrapper | null = null

  beforeEach(() => {
    setActivePinia(createPinia())
    const store = useAppStore()
    store.setLocale('en')
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = null
  })

  it('renders 404 message, requested path, navigation links, and supports DE/EN', async () => {
    const router = makeTestRouter()
    await router.push('/foo/bar')
    await router.isReady()

    const store = useAppStore()
    wrapper = mount(NotFoundPage, {
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.find('h1').text()).toBe('Page not found')
    expect(wrapper.find('.nf-path').text()).toContain('/foo/bar')

    const hrefs = wrapper.findAll('.nf-actions a').map(a => a.attributes('href'))
    expect(hrefs).toEqual(['/', '/#projects', '/cv'])

    store.setLocale('de')
    await wrapper.vm.$nextTick()

    expect(wrapper.find('.eyebrow').text()).toContain('404')
    expect(wrapper.find('h1').text()).toBe('Seite nicht gefunden')
  })
})
