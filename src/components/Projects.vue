<template>
  <div class="projects-wrap">
    <!-- Filter bar -->
    <div class="filter-bar">
      <div :aria-label="t.projects.filterTabsAria" class="filter-tabs" role="tablist">
        <button
          v-for="tab in categoryTabs"
          :key="tab.id"
          :aria-selected="selectedCategory === tab.id && !appStore.activeSkillFilter"
          :class="['filter-tab', { active: selectedCategory === tab.id && !appStore.activeSkillFilter }]"
          role="tab"
          type="button"
          @click="selectCategory(tab.id)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div v-if="appStore.activeSkillFilter" class="active-skill-pill">
        <span>{{ t.projects.activeSkillPrefix }} <strong>{{ appStore.activeSkillFilter }}</strong></span>
        <button class="clear-btn" type="button" @click="appStore.setActiveSkillFilter(null)">
          {{ t.projects.clearFilter }} ×
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="filteredFeatured.length === 0 && filteredArchive.length === 0" class="empty-state spotlight-card">
      <p>{{ t.projects.emptyFilter }}</p>
      <button class="btn btn-secondary" type="button" @click="resetAllFilters">
        {{ t.projects.clearFilter }}
      </button>
    </div>

    <!-- Flagship Case Studies -->
    <div v-if="filteredFeatured.length > 0" class="featured-grid">
      <article
        v-for="project in filteredFeatured"
        :key="project.slug"
        class="project-card featured spotlight-card"
        @mousemove="onPointerMove"
      >
        <div class="thumb">
          <div class="thumb-badges">
            <span class="num">{{ project.num }} · {{ project.year }}</span>
            <span class="flagship-badge">{{ t.projects.featuredLabel }}</span>
          </div>
          <img
            :alt="project.title"
            loading="lazy"
            :src="project.image"
          >
        </div>

        <div class="body">
          <div class="title-row">
            <h3>{{ project.title }}</h3>
            <div v-if="project.metrics" class="metrics">
              <span v-for="metric in project.metrics" :key="metric.en" class="metric-chip">
                {{ l(metric) }}
              </span>
            </div>
          </div>

          <p>{{ l(project.summary) }}</p>

          <div class="tags">
            <span
              v-for="tag in project.tags"
              :key="tag"
              :class="{ highlighted: isTagActive(tag) }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="card-links">
            <router-link
              class="case-link"
              :to="`/projects/${project.slug}`"
            >
              {{ t.projects.caseStudyCta }} →
            </router-link>

            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              rel="noopener"
              target="_blank"
            >
              {{ l(link.text) }} ↗
            </a>
          </div>
        </div>
      </article>
    </div>

    <!-- Interactive Crashmon Log Inspector -->
    <CrashmonDemo v-if="showCrashmonDemo" />

    <!-- Lab & Archive -->
    <div v-if="filteredArchive.length > 0" class="archive-section">
      <div class="archive-head">
        <span class="eyebrow">{{ t.projects.archiveEyebrow }}</span>
        <h3>{{ t.projects.archiveTitle }}</h3>
      </div>

      <div class="archive-list">
        <article
          v-for="project in filteredArchive"
          :key="project.slug"
          class="project-card archive-row spotlight-card"
          @mousemove="onPointerMove"
        >
          <div class="archive-thumb">
            <img :alt="project.title" loading="lazy" :src="project.image">
          </div>

          <div class="archive-main">
            <div class="archive-meta">
              <span class="num-inline">{{ project.num }}</span>
              <span class="year-inline">{{ project.year }}</span>
              <h4>{{ project.title }}</h4>
            </div>
            <p>{{ l(project.summary) }}</p>
          </div>

          <div class="archive-side">
            <div class="tags compact">
              <span
                v-for="tag in project.tags"
                :key="tag"
                :class="{ highlighted: isTagActive(tag) }"
              >
                {{ tag }}
              </span>
            </div>
            <div class="card-links">
              <a
                v-for="link in project.links"
                :key="link.url"
                :href="link.url"
                rel="noopener"
                target="_blank"
              >
                {{ l(link.text) }} ↗
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import CrashmonDemo from '@/components/CrashmonDemo.vue'
  import { useI18n } from '@/composables/useI18n'
  import { useSpotlight } from '@/composables/useSpotlight'
  import { ARCHIVE_PROJECTS, FEATURED_PROJECTS, SKILL_GROUPS } from '@/data/portfolio'
  import type { Project } from '@/data/types'
  import { useAppStore } from '@/stores/app'

  type CategoryFilter = 'all' | 'systems' | 'web'

  const appStore = useAppStore()
  const { t, l } = useI18n()
  const { onPointerMove } = useSpotlight()
  const selectedCategory = ref<CategoryFilter>('all')

  const categoryTabs = computed<Array<{ id: CategoryFilter; label: string }>>(() => [
    { id: 'all', label: t.value.projects.filterAll },
    { id: 'systems', label: t.value.projects.filterSystems },
    { id: 'web', label: t.value.projects.filterWeb },
  ])

  const selectCategory = (category: CategoryFilter): void => {
    selectedCategory.value = category
    if (appStore.activeSkillFilter) {
      appStore.setActiveSkillFilter(null)
    }
  }

  const resetAllFilters = (): void => {
    selectedCategory.value = 'all'
    if (appStore.activeSkillFilter) {
      appStore.setActiveSkillFilter(null)
    }
  }

  const skillMatchingSlugs = computed<Set<string>>(() => {
    const active = appStore.activeSkillFilter
    if (!active) return new Set()
    const slugs = new Set<string>()
    for (const group of SKILL_GROUPS) {
      for (const item of group.items) {
        if (item.filterTag.toLowerCase() === active.toLowerCase()) {
          for (const slug of item.projectSlugs) {
            slugs.add(slug)
          }
        }
      }
    }
    return slugs
  })

  const matchesFilters = (project: Project): boolean => {
    const activeSkill = appStore.activeSkillFilter
    if (activeSkill) {
      const tagMatch = project.tags.some(
        tag => tag.toLowerCase() === activeSkill.toLowerCase()
      )
      return tagMatch || skillMatchingSlugs.value.has(project.slug)
    }
    if (selectedCategory.value === 'all') return true
    return project.category === selectedCategory.value
  }

  const filteredFeatured = computed<Project[]>(() =>
    FEATURED_PROJECTS.filter(matchesFilters)
  )

  const filteredArchive = computed<Project[]>(() =>
    ARCHIVE_PROJECTS.filter(matchesFilters)
  )

  const showCrashmonDemo = computed<boolean>(() => {
    if (appStore.activeSkillFilter) {
      return filteredFeatured.value.some(p => p.slug === 'crashmon')
    }
    return selectedCategory.value !== 'web'
  })

  const isTagActive = (tag: string): boolean =>
    Boolean(appStore.activeSkillFilter && tag.toLowerCase() === appStore.activeSkillFilter.toLowerCase())
</script>

<style scoped>
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.filter-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tab {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid var(--hairline);
  background: var(--panel);
  color: var(--ink-dim);
  cursor: pointer;
  transition: border-color 0.18s, color 0.18s, background 0.18s;
}

.filter-tab.active,
.filter-tab:hover {
  color: var(--ink);
  border-color: var(--signal);
  background: var(--signal-soft);
}

.active-skill-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid var(--signal);
  background: var(--signal-soft);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink);
}

.clear-btn {
  border: 0;
  background: transparent;
  color: var(--signal);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  cursor: pointer;
  padding: 0;
}

.empty-state {
  padding: 36px 24px;
  text-align: center;
  color: var(--ink-dim);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.project-card.featured {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.project-card.featured:hover {
  transform: translateY(-4px);
  border-color: var(--signal);
}

.thumb {
  aspect-ratio: 16 / 10;
  background: var(--deep);
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--hairline);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.94;
  transition: opacity 0.3s, transform 0.4s;
}

.project-card.featured:hover .thumb img {
  opacity: 1;
  transform: scale(1.03);
}

.thumb-badges {
  position: absolute;
  top: 12px;
  left: 14px;
  right: 14px;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  pointer-events: none;
}

.num,
.flagship-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(6, 8, 17, 0.78);
  color: #eef0f8;
  border: 1px solid rgba(140, 155, 220, 0.28);
  backdrop-filter: blur(8px);
}

.flagship-badge {
  color: #3ee6c8;
}

.body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.title-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 12px;
}

.project-card.featured h3 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.32rem;
  margin: 0;
  color: var(--ink);
}

.metrics {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.metric-chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  color: var(--aurora-teal);
  background: var(--teal-soft);
  padding: 3px 8px;
  border-radius: 6px;
}

.project-card.featured p {
  color: var(--ink-dim);
  font-size: 0.94rem;
  line-height: 1.6;
  margin: 0;
  flex: 1;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 18px 0 18px;
}

.tags.compact {
  margin: 0 0 10px;
  justify-content: flex-end;
}

.tags span {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  color: var(--ink-dim);
  border: 1px solid var(--hairline);
  background: var(--panel-2);
  padding: 4px 10px;
  border-radius: 999px;
}

.tags span.highlighted {
  border-color: var(--signal);
  color: var(--ink);
  background: var(--signal-soft);
}

.card-links {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.card-links a {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  text-decoration: none;
  color: var(--signal);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: transform 0.16s, color 0.16s;
}

.card-links a.case-link {
  padding: 7px 13px;
  border-radius: 9px;
  background: var(--signal-soft);
  border: 1px solid var(--hairline-strong);
  color: var(--ink);
}

.card-links a:hover {
  transform: translateX(2px);
}

.archive-section {
  margin-top: 38px;
}

.archive-head {
  margin-bottom: 16px;
}

.archive-head h3 {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  margin: 6px 0 0;
  color: var(--ink);
}

.archive-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.archive-row {
  display: grid;
  grid-template-columns: 96px 1fr auto;
  gap: 20px;
  align-items: center;
  padding: 16px 20px;
}

.archive-row:hover {
  border-color: var(--signal);
}

.archive-thumb {
  width: 96px;
  height: 64px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--hairline);
  background: var(--deep);
}

.archive-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.archive-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.num-inline,
.year-inline {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  color: var(--signal);
}

.year-inline {
  color: var(--ink-faint);
}

.archive-main h4 {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  margin: 0;
  color: var(--ink);
}

.archive-main p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-dim);
}

.archive-side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

@media (max-width: 900px) {
  .featured-grid {
    grid-template-columns: 1fr;
  }

  .archive-row {
    grid-template-columns: 1fr;
    align-items: start;
    gap: 14px;
  }

  .archive-thumb {
    width: 100%;
    height: 140px;
  }

  .archive-side {
    align-items: flex-start;
  }

  .tags.compact {
    justify-content: flex-start;
  }
}
</style>
