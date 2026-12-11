<template>
  <section class="not-found-page">
    <div class="wrap">
      <div class="not-found-card spotlight-card" @mousemove="onPointerMove">
        <span class="eyebrow">{{ t.notFound.eyebrow }}</span>
        <h1>{{ t.notFound.title }}</h1>
        <p class="nf-sub">{{ t.notFound.subtitle }}</p>

        <div class="nf-path">
          <span>{{ t.notFound.pathLabel }}:</span>
          <code>{{ route.fullPath }}</code>
        </div>

        <div class="nf-actions">
          <router-link class="btn btn-primary" to="/">
            {{ t.notFound.homeCta }} →
          </router-link>
          <router-link class="btn btn-secondary" :to="{ path: '/', hash: '#projects' }">
            {{ t.notFound.projectsCta }}
          </router-link>
          <router-link class="btn btn-ghost" to="/cv">
            {{ t.notFound.cvCta }}
          </router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { useI18n } from '@/composables/useI18n'
  import { useSpotlight } from '@/composables/useSpotlight'

  const route = useRoute()
  const { t } = useI18n()
  const { onPointerMove } = useSpotlight()
</script>

<style scoped>
.not-found-page {
  padding: 140px 0 96px;
}

.not-found-card {
  max-width: 680px;
  margin: 0 auto;
  padding: 40px 32px;
}

.not-found-card h1 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.9rem, 4vw, 2.75rem);
  letter-spacing: -0.025em;
  line-height: 1.08;
  margin: 12px 0 12px;
  color: var(--ink);
}

.nf-sub {
  margin: 0 0 22px;
  color: var(--ink-dim);
  font-size: 0.98rem;
  line-height: 1.65;
  max-width: 52ch;
}

.nf-path {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: 10px;
  background: var(--deep);
  border: 1px solid var(--hairline);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--ink-dim);
  margin-bottom: 28px;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.nf-path code {
  color: var(--aurora-teal);
  font-family: var(--font-mono);
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 600px) {
  .not-found-page {
    padding: 120px 0 72px;
  }

  .not-found-card {
    padding: 28px 20px;
  }
}
</style>
