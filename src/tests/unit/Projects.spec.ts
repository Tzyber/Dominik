import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h, type VNode } from 'vue'
import Projects from '@/components/Projects.vue'
import { useAppStore } from '@/stores/app'

const RouterLinkStub = defineComponent({
  name: 'RouterLink',
  props: {
    to: {
      type: [String, Object],
      required: true,
    },
  },
  setup (props, { slots }): () => VNode {
    return (): VNode =>
      h(
        'a',
        {
          'data-to': typeof props.to === 'string' ? props.to : JSON.stringify(props.to),
        },
        slots.default?.(),
      )
  },
})

describe('Projects.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const store = useAppStore()
    store.setLocale('en')
  })

  it('renders all 5 projects across featured and archive sections', () => {
    const wrapper = mount(Projects, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })

    const featuredCards = wrapper.findAll('.project-card.featured')
    const archiveRows = wrapper.findAll('.project-card.archive-row')
    const allCards = wrapper.findAll('.project-card')

    expect(featuredCards.length).toBe(2)
    expect(archiveRows.length).toBe(3)
    expect(allCards.length).toBe(5)
  })

  it('renders flagship Protium and Crashmon content with case study links', () => {
    const wrapper = mount(Projects, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
      },
    })

    const featured = wrapper.findAll('.project-card.featured')
    expect(featured[0].text()).toContain('Protium')
    expect(featured[0].text()).toContain('Tauri')
    expect(featured[0].text()).toContain('Rust')
    expect(featured[0].text()).toContain('Unit-tested')
    expect(featured[0].text()).not.toContain('Fully Tested')
    expect(featured[1].text()).toContain('Crashmon')
    expect(featured[1].text()).toContain('systemd')

    const caseLink = featured[0].find('.case-link')
    expect(caseLink.exists()).toBe(true)
    expect(caseLink.attributes('data-to')).toBe('/projects/protium')
  })

  it('filters projects by category tab', async () => {
    const wrapper = mount(Projects, {
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
        },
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
})
