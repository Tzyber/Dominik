import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import CrashmonDemo from '@/components/CrashmonDemo.vue'
import { useAppStore } from '@/stores/app'

describe('CrashmonDemo.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const store = useAppStore()
    store.setLocale('en')
  })

  it('switches between Crashmon Report and Raw journalctl views', async () => {
    const wrapper = mount(CrashmonDemo)

    expect(wrapper.find('.report-view').exists()).toBe(true)
    expect(wrapper.find('.raw-view').exists()).toBe(false)
    expect(wrapper.text()).toContain('rust-analyzer')

    const modeButtons = wrapper.findAll('.mode-btn')
    await modeButtons[1].trigger('click')

    expect(wrapper.find('.report-view').exists()).toBe(false)
    expect(wrapper.find('.raw-view').exists()).toBe(true)
    expect(wrapper.find('.raw-view').text()).toContain('invoked oom-killer')

    await modeButtons[0].trigger('click')
    expect(wrapper.find('.report-view').exists()).toBe(true)
  })

  it('switches between Linux crash scenarios', async () => {
    const wrapper = mount(CrashmonDemo)

    const tabs = wrapper.findAll('.tab-btn')
    expect(tabs.length).toBe(3)

    await tabs[1].trigger('click')
    expect(wrapper.text()).toContain('amdgpu')
    expect(wrapper.text()).toContain('hardware reset')

    await tabs[2].trigger('click')
    expect(wrapper.text()).toContain('libavcodec.so.60')
  })
})
