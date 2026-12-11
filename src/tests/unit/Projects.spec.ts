import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import Projects from '@/components/Projects.vue'
import { useAppStore } from '@/stores/app'

const makeTestRouter = (): ReturnType<typeof createRouter> =>
  createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/projects/:slug', component: { template: '<div />' } },
    ],
  })

describe('Projects.vue', () => {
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

  it('renders all 5 projects across featured and archive sections', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    wrapper = mount(Projects, {
      global: {
        plugins: [router],
      },
    })

    const featuredCards = wrapper.findAll('.project-card.featured')
    const archiveRows = wrapper.findAll('.project-card.archive-row')
    const allCards = wrapper.findAll('.project-card')

    expect(featuredCards.length).toBe(2)
    expect(archiveRows.length).toBe(3)
    expect(allCards.length).toBe(5)
  })

  it('renders flagship Protium and Crashmon content with case study links', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    wrapper = mount(Projects, {
      global: {
        plugins: [router],
      },
    })

    const featured = wrapper.findAll('.project-card.featured')
    expect(featured[0].text()).toContain('Protium')
    expect(featured[0].text()).toContain('Tauri')
    expect(featured[0].text()).toContain('Rust')
    expect(featured[0].text()).toContain('Unit-tested')
    expect(featured[1].text()).toContain('Crashmon')
    expect(featured[1].text()).toContain('systemd')

    const protiumLink = featured[0].find('.case-link')
    expect(protiumLink.exists()).toBe(true)
    expect(protiumLink.attributes('href')).toBe('/projects/protium')

    const crashmonLink = featured[1].find('.case-link')
    expect(crashmonLink.exists()).toBe(true)
    expect(crashmonLink.attributes('href')).toBe('/projects/crashmon')
  })

  it('filters projects by category tab', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    wrapper = mount(Projects, {
      global: {
        plugins: [router],
      },
    })

    const tabs = wrapper.findAll('.filter-tab')
    // Click "Vue & TypeScript" (web) tab
    await tabs[2].trigger('click')
    expect(wrapper.findAll('.project-card.featured').length).toBe(0)
    expect(wrapper.findAll('.project-card.archive-row').length).toBe(3)

    // Click "Rust & Linux" (systems) tab
    await tabs[1].trigger('click')
    expect(wrapper.findAll('.project-card.featured').length).toBe(2)
    expect(wrapper.findAll('.project-card.archive-row').length).toBe(0)
  })

  it('filters projects by active skill tag including CSS / SCSS', async () => {
    const router = makeTestRouter()
    await router.push('/')
    await router.isReady()

    const store = useAppStore()
    wrapper = mount(Projects, {
      global: {
        plugins: [router],
      },
    })

    store.setActiveSkillFilter('CSS / SCSS')
    await wrapper.vm.$nextTick()

    const pill = wrapper.find('.active-skill-pill')
    expect(pill.exists()).toBe(true)
    expect(pill.text()).toContain('CSS / SCSS')

    expect(wrapper.findAll('.project-card.featured').length).toBe(0)
    const archiveRows = wrapper.findAll('.project-card.archive-row')
    expect(archiveRows.length).toBe(2)
    expect(archiveRows.map(row => row.find('h4').text())).toEqual([
      'Portfolio (Tactile Telemetry)',
      'Netflix Clone (Orbit)',
    ])
  })
})
