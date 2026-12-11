<template>
  <div class="case-page">
    <div class="wrap">
      <router-link class="back-link" :to="{ path: '/', hash: '#projects' }">
        ← {{ t.caseStudy.backToWork }}
      </router-link>

      <div v-if="!project || !project.caseStudy" class="not-found spotlight-card">
        <h1>{{ t.caseStudy.notFoundTitle }}</h1>
        <p>{{ t.caseStudy.notFoundText }}</p>
        <router-link class="btn btn-primary" to="/">
          {{ t.caseStudy.backToWork }}
        </router-link>
      </div>

      <article v-else class="case-article">
        <header class="case-header">
          <div class="case-meta-top">
            <span class="pill">{{ project.num }} · {{ project.year }}</span>
            <span class="pill accent">{{ project.caseStudy.platform }}</span>
          </div>

          <h1>{{ project.title }}</h1>
          <p class="tagline">{{ l(project.caseStudy.tagline) }}</p>
          <p class="summary">{{ l(project.summary) }}</p>

          <div class="header-actions">
            <a
              v-for="link in project.links"
              :key="link.url"
              class="btn btn-primary"
              :href="link.url"
              rel="noopener"
              target="_blank"
            >
              {{ l(link.text) }} ↗
            </a>
            <router-link class="btn btn-secondary" to="/cv">
              {{ t.hero.secondaryCta }}
            </router-link>
          </div>
        </header>

        <div class="hero-frame spotlight-card">
          <img :alt="project.title" :src="project.image">
        </div>

        <div class="meta-strip spotlight-card">
          <div>
            <span class="strip-label">{{ t.caseStudy.roleLabel }}</span>
            <span class="strip-value">{{ l(project.caseStudy.role) }}</span>
          </div>
          <div>
            <span class="strip-label">{{ t.caseStudy.platformLabel }}</span>
            <span class="strip-value">{{ project.caseStudy.platform }}</span>
          </div>
          <div>
            <span class="strip-label">{{ t.caseStudy.stackLabel }}</span>
            <span class="strip-value">{{ project.tags.join(' · ') }}</span>
          </div>
        </div>

        <section class="case-section spotlight-card">
          <h2>{{ t.caseStudy.problemTitle }}</h2>
          <p>{{ l(project.caseStudy.problem) }}</p>
        </section>

        <section class="case-section spotlight-card">
          <h2>{{ t.caseStudy.architectureTitle }}</h2>
          <p>{{ l(project.caseStudy.architectureSummary) }}</p>

          <div :aria-label="`${project.title} — ${t.caseStudy.architectureDiagramAria}`" class="arch-diagram" role="img">
            <div class="arch-flow">
              <template v-for="(node, index) in project.caseStudy.architectureNodes" :key="node.id">
                <div :class="['arch-node', node.accent ?? 'signal']">
                  <span class="node-idx">0{{ index + 1 }}</span>
                  <strong>{{ node.label }}</strong>
                  <span>{{ node.sublabel }}</span>
                </div>
                <div
                  v-if="index < project.caseStudy.architectureNodes.length - 1"
                  aria-hidden="true"
                  class="arch-arrow"
                >
                  <svg fill="none" viewBox="0 0 36 20">
                    <path
                      d="M2 10h28m0 0l-6-6m6 6l-6 6"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.8"
                    />
                  </svg>
                </div>
              </template>
            </div>
          </div>
        </section>

        <section class="case-section spotlight-card">
          <h2>{{ t.caseStudy.decisionsTitle }}</h2>
          <div class="decisions-grid">
            <div
              v-for="decision in project.caseStudy.decisions"
              :key="decision.title.en"
              class="decision-card"
            >
              <h3>{{ l(decision.title) }}</h3>
              <p>{{ l(decision.detail) }}</p>
            </div>
          </div>
        </section>

        <section v-if="project.slug === 'crashmon'" class="case-demo-wrap">
          <h2 class="demo-heading">{{ t.caseStudy.interactiveTitle }}</h2>
          <CrashmonDemo />
        </section>

        <section class="case-section spotlight-card">
          <h2>{{ t.caseStudy.outcomeTitle }}</h2>
          <p>{{ l(project.caseStudy.outcome) }}</p>
        </section>

        <div v-if="otherFlagship" class="next-case spotlight-card">
          <div>
            <span class="strip-label">{{ t.caseStudy.nextCaseStudy }}</span>
            <h3>{{ otherFlagship.title }}</h3>
            <p>{{ l(otherFlagship.summary) }}</p>
          </div>
          <router-link class="btn btn-primary" :to="`/projects/${otherFlagship.slug}`">
            {{ t.projects.caseStudyCta }} →
          </router-link>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute } from 'vue-router'
  import CrashmonDemo from '@/components/CrashmonDemo.vue'
  import { useI18n } from '@/composables/useI18n'
  import { FEATURED_PROJECTS } from '@/data/portfolio'
  import type { Project } from '@/data/types'

  const route = useRoute()
  const { t, l } = useI18n()

  const currentSlug = computed<string>(() => {
    const params = route.params as Record<string, string | string[] | undefined>
    const raw = params.slug
    return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
  })

  const project = computed<Project | undefined>(() =>
    FEATURED_PROJECTS.find(item => item.slug === currentSlug.value)
  )

  const otherFlagship = computed<Project | undefined>(() =>
    FEATURED_PROJECTS.find(item => item.slug !== currentSlug.value)
  )
</script>

<style scoped>
.case-page {
  padding: 120px 0 88px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--signal);
  margin-bottom: 24px;
}

.back-link:hover {
  text-decoration: underline;
}

.not-found {
  padding: 40px;
  text-align: center;
}

.case-header {
  margin-bottom: 28px;
}

.case-meta-top {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.pill.accent {
  color: var(--aurora-teal);
}

.case-header h1 {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 0 0 10px;
  color: var(--ink);
}

.tagline {
  font-family: var(--font-display);
  font-size: clamp(1.1rem, 2.2vw, 1.4rem);
  color: var(--signal);
  margin: 0 0 12px;
}

.summary {
  color: var(--ink-dim);
  font-size: 1rem;
  line-height: 1.65;
  max-width: 68ch;
  margin: 0 0 22px;
}

.header-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-frame {
  overflow: hidden;
  padding: 10px;
  margin-bottom: 20px;
}

.hero-frame img {
  width: 100%;
  max-height: 520px;
  object-fit: cover;
  border-radius: 12px;
  display: block;
}

.meta-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding: 20px 24px;
  margin-bottom: 20px;
}

.strip-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-faint);
  margin-bottom: 4px;
}

.strip-value {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--ink);
}

.case-section {
  padding: 28px;
  margin-bottom: 20px;
}

.case-section h2,
.demo-heading {
  font-family: var(--font-display);
  font-size: 1.32rem;
  font-weight: 600;
  margin: 0 0 12px;
  color: var(--ink);
}

.case-section p {
  color: var(--ink-dim);
  line-height: 1.72;
  margin: 0;
}

.arch-diagram {
  margin-top: 22px;
  padding: 20px;
  border-radius: 14px;
  background: var(--deep);
  border: 1px solid var(--hairline);
}

.arch-flow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.arch-node {
  flex: 1;
  min-width: 0;
  padding: 14px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--hairline-strong);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.arch-node.teal {
  border-color: rgba(62, 230, 200, 0.45);
}

.arch-node.aurora {
  border-color: rgba(255, 92, 154, 0.45);
}

.node-idx {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--signal);
}

.arch-node strong {
  font-family: var(--font-display);
  font-size: 0.95rem;
  color: var(--ink);
}

.arch-node span:last-child {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-dim);
}

.arch-arrow {
  color: var(--signal);
  width: 28px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.arch-arrow svg {
  width: 24px;
  height: 16px;
}

.decisions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin-top: 12px;
}

.decision-card {
  padding: 18px;
  border-radius: 12px;
  background: var(--deep);
  border: 1px solid var(--hairline);
}

.decision-card h3 {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 8px;
  color: var(--ink);
}

.decision-card p {
  font-size: 0.88rem;
  line-height: 1.6;
}

.case-demo-wrap {
  margin: 28px 0 24px;
}

.next-case {
  padding: 26px;
  margin-top: 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.next-case h3 {
  font-family: var(--font-display);
  font-size: 1.35rem;
  margin: 4px 0 6px;
  color: var(--ink);
}

.next-case p {
  margin: 0;
  color: var(--ink-dim);
  max-width: 56ch;
  font-size: 0.9rem;
}

@media (max-width: 860px) {
  .meta-strip,
  .decisions-grid {
    grid-template-columns: 1fr;
  }

  .arch-flow {
    flex-direction: column;
    align-items: stretch;
  }

  .arch-arrow {
    width: 100%;
    height: 24px;
    transform: rotate(90deg);
  }
}
</style>
