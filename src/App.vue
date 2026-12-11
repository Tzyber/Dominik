<template>
  <div id="app">
    <Starfield v-if="appStore.particleVisible && appStore.theme === 'dark'" />
    <Navigation />
    <main>
      <router-view />
    </main>
    <Footer />
    <CommandPalette />
    <ToastBanner />
  </div>
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue'
  import CommandPalette from '@/components/CommandPalette.vue'
  import Footer from '@/components/Footer.vue'
  import Navigation from '@/components/Navigation.vue'
  import Starfield from '@/components/Starfield.vue'
  import ToastBanner from '@/components/ToastBanner.vue'
  import { useAppStore } from '@/stores/app'

  const appStore = useAppStore()

  onMounted(() => {
    appStore.initPreferences()
  })
</script>
