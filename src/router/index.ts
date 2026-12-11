import { type RouterScrollBehavior } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router/auto'
import { setupLayouts } from 'virtual:generated-layouts'
import { routes } from 'vue-router/auto-routes'

const scrollBehavior: RouterScrollBehavior = (to, _from, savedPosition) => {
  if (savedPosition) {
    return savedPosition
  }
  if (to.hash) {
    const prefersReducedMotion = typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return {
      el: to.hash,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    }
  }
  return { top: 0 }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: setupLayouts(routes),
  scrollBehavior,
})

router.onError((err: Error, _to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (!localStorage.getItem('app:dynamic-reload')) {
      console.log('Redirecting to home to fix dynamic import error')
      localStorage.setItem('app:dynamic-reload', 'true')
      void router.replace('/') // Hier wird auf die Startseite weitergeleitet
    } else {
      console.error('Dynamic import error, redirecting did not fix it', err)
    }
  } else {
    console.error(err)
  }
})

void router.isReady().then(() => {
  localStorage.removeItem('app:dynamic-reload')
})

export default router
