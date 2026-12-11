<template>
  <div class="cv-page">
    <div class="wrap">
      <div class="cv-toolbar no-print">
        <router-link class="back-link" to="/">← {{ t.cv.backHome }}</router-link>
        <div class="toolbar-actions">
          <button class="btn btn-secondary" type="button" @click="appStore.toggleLocale">
            {{ appStore.locale === 'de' ? 'EN' : 'DE' }}
          </button>
          <button class="btn btn-primary" type="button" @click="printCv">
            {{ t.cv.printBtn }}
          </button>
        </div>
      </div>

      <article class="cv-sheet spotlight-card">
        <header class="cv-header">
          <div>
            <span class="eyebrow">{{ CONTACT.coordinates }} · {{ CONTACT.location }}</span>
            <h1>{{ CONTACT.name }}</h1>
            <p class="cv-role">{{ t.cv.subtitle }}</p>
          </div>
          <div class="cv-contact">
            <a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a>
            <a :href="CONTACT.github" rel="noopener" target="_blank">github.com/Tzyber</a>
            <span>{{ CONTACT.location }}</span>
          </div>
        </header>

        <section class="cv-section">
          <h2>{{ t.cv.profileTitle }}</h2>
          <p class="profile-copy">{{ t.cv.profileText }}</p>
        </section>

        <div class="cv-columns">
          <div class="cv-main">
            <section class="cv-section">
              <h2>{{ t.cv.experienceTitle }}</h2>
              <div class="cv-timeline">
                <div v-for="item in TIMELINE_EVENTS" :key="item.title" class="cv-entry">
                  <div class="entry-head">
                    <strong>{{ item.title }} — {{ l(item.role) }}</strong>
                    <span class="entry-date">{{ item.date }}</span>
                  </div>
                  <p>{{ l(item.description) }}</p>
                </div>
              </div>
            </section>

            <section class="cv-section">
              <h2>{{ t.cv.projectsTitle }}</h2>
              <div class="cv-projects">
                <div v-for="proj in FEATURED_PROJECTS" :key="proj.slug" class="cv-entry">
                  <div class="entry-head">
                    <strong>{{ proj.title }}</strong>
                    <span class="entry-date">{{ proj.tags.join(' · ') }}</span>
                  </div>
                  <p>{{ l(proj.summary) }}</p>
                </div>
              </div>
            </section>
          </div>

          <aside class="cv-side">
            <section class="cv-section">
              <h2>{{ t.cv.skillsTitle }}</h2>
              <div v-for="group in SKILL_GROUPS" :key="group.id" class="skill-cat">
                <h3>{{ l(group.title) }}</h3>
                <div class="cv-tags">
                  <span v-for="item in group.items" :key="item.id">{{ item.name }}</span>
                </div>
              </div>
            </section>

            <section class="cv-section">
              <h2>{{ t.cv.certsTitle }}</h2>
              <dl class="cv-facts">
                <div>
                  <dt>{{ t.cv.certLabel }}</dt>
                  <dd>{{ t.cv.certValue }}</dd>
                </div>
                <div>
                  <dt>{{ t.cv.languagesLabel }}</dt>
                  <dd>{{ t.cv.languagesValue }}</dd>
                </div>
                <div>
                  <dt>{{ t.cv.locationLabel }}</dt>
                  <dd>{{ CONTACT.location }}</dd>
                </div>
                <div>
                  <dt>{{ t.cv.availabilityLabel }}</dt>
                  <dd>{{ t.cv.availabilityValue }}</dd>
                </div>
              </dl>
            </section>
          </aside>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useI18n } from '@/composables/useI18n'
  import { CONTACT, FEATURED_PROJECTS, SKILL_GROUPS, TIMELINE_EVENTS } from '@/data/portfolio'
  import { useAppStore } from '@/stores/app'

  const appStore = useAppStore()
  const { t, l } = useI18n()

  const printCv = (): void => {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print()
    }
  }
</script>

<style scoped>
.cv-page {
  padding: 116px 0 80px;
}

.cv-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.back-link {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--signal);
}

.toolbar-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.cv-sheet {
  padding: 36px;
}

.cv-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--hairline-strong);
}

.cv-header h1 {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin: 8px 0 4px;
  color: var(--ink);
}

.cv-role {
  margin: 0;
  color: var(--signal);
  font-family: var(--font-display);
  font-size: 1.08rem;
  font-weight: 500;
}

.cv-contact {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--ink-dim);
}

.cv-contact a {
  color: var(--ink);
  text-decoration: none;
}

.cv-contact a:hover {
  color: var(--signal);
}

.cv-section {
  margin-top: 26px;
}

.cv-section h2 {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--signal);
  margin: 0 0 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--hairline);
}

.profile-copy {
  margin: 0;
  color: var(--ink-dim);
  line-height: 1.68;
}

.cv-columns {
  display: grid;
  grid-template-columns: 1.4fr 0.9fr;
  gap: 32px;
  margin-top: 8px;
}

.cv-timeline,
.cv-projects {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cv-entry .entry-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.cv-entry strong {
  font-family: var(--font-display);
  font-size: 0.98rem;
  color: var(--ink);
}

.entry-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--aurora-teal);
}

.cv-entry p {
  margin: 4px 0 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-dim);
}

.skill-cat {
  margin-bottom: 14px;
}

.skill-cat h3 {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  margin: 0 0 8px;
  color: var(--ink);
}

.cv-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cv-tags span {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-dim);
  border: 1px solid var(--hairline);
  background: var(--panel-2);
  padding: 3px 9px;
  border-radius: 6px;
}

.cv-facts {
  margin: 0;
  display: grid;
  gap: 10px;
}

.cv-facts dt {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-faint);
}

.cv-facts dd {
  margin: 2px 0 0;
  font-size: 0.88rem;
  color: var(--ink);
}

@media (max-width: 860px) {
  .cv-sheet {
    padding: 22px;
  }

  .cv-contact {
    align-items: flex-start;
  }

  .cv-columns {
    grid-template-columns: 1fr;
  }
}

@media print {
  .cv-page {
    padding: 0;
  }

  .cv-sheet {
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  .cv-columns {
    grid-template-columns: 1.45fr 0.85fr;
    gap: 24px;
  }
}
</style>
