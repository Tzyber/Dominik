<template>
  <div>
    <!-- HERO -->
    <section id="home" class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <div class="telemetry-bar">
            <span class="pill availability-pill">
              <span aria-hidden="true" class="status-pulse" />
              {{ t.hero.availability }}
            </span>
          </div>

          <div class="telemetry-coords">
            {{ t.hero.eyebrow }} · <b>{{ CONTACT.coordinates }}</b> · WUPPERTAL · {{ wuppertalTime }}
          </div>

          <h1>Dominik<br>Dörrier</h1>

          <p class="role">
            {{ t.hero.headlinePrefix }}
            <span class="mark">{{ t.hero.headlineHighlight }}</span>
            {{ t.hero.headlineSuffix }}
          </p>

          <p class="hero-sub">
            {{ t.hero.subcopy }}
          </p>

          <div class="cta-row">
            <a class="btn btn-primary" href="#projects" @click.prevent="scrollToSection('projects')">
              {{ t.hero.primaryCta }} ↓
            </a>
            <router-link class="btn btn-secondary" to="/cv">
              {{ t.hero.secondaryCta }} →
            </router-link>
            <button class="btn btn-ghost" type="button" @click="onCopyEmail">
              {{ t.hero.copyEmailCta }}
            </button>
            <a class="btn btn-ghost" :href="CONTACT.github" rel="noopener" target="_blank">
              GitHub ↗
            </a>
          </div>
        </div>

        <div
          class="porthole-card spotlight-card"
          @mouseleave="resetPortholeTilt"
          @mousemove="onPortholeMove"
        >
          <div aria-hidden="true" class="card-corners">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div class="porthole-meta">
            <span>{{ t.hero.portholeRole }}</span>
            <span class="meta-live">ONLINE</span>
          </div>

          <div class="porthole" :style="portholeTransform">
            <div class="ring outer" />
            <div class="ring" />
            <div class="disc">
              <img :alt="t.hero.portraitAlt" class="figure" :src="meWebp">
            </div>
          </div>

          <div class="porthole-foot">
            <span>TypeScript · Vue · Rust</span>
            <span>{{ CONTACT.coordinates }}</span>
          </div>
        </div>
      </div>

      <a class="scroll-hint" href="#projects" @click.prevent="scrollToSection('projects')">
        {{ t.hero.scrollHint }}
      </a>
    </section>

    <div class="wrap"><div class="divider" /></div>

    <!-- 01: SELECTED WORK -->
    <section id="projects" class="block">
      <div class="wrap">
        <span class="eyebrow">{{ t.projects.eyebrow }}</span>
        <h2 class="section-title">{{ t.projects.title }}</h2>
        <p class="section-sub">{{ t.projects.subtitle }}</p>
        <Projects />
      </div>
    </section>

    <div class="wrap"><div class="divider" /></div>

    <!-- 02: ABOUT & BENTO -->
    <section id="about" class="block">
      <div class="wrap">
        <span class="eyebrow">{{ t.about.eyebrow }}</span>
        <h2 class="section-title">{{ t.about.title }}</h2>

        <div class="bento-grid">
          <article class="bento-card bento-story spotlight-card" @mousemove="onPointerMove">
            <p class="lede">
              {{ t.about.ledePrefix }}<em>{{ t.about.ledeEm }}</em>{{ t.about.ledeSuffix }}
            </p>
            <div class="about-body">
              <p>{{ t.about.p1 }}</p>
              <p>{{ t.about.p2 }}</p>
            </div>
          </article>

          <aside class="bento-card bento-now spotlight-card" @mousemove="onPointerMove">
            <span class="mini-eyebrow">{{ t.about.nowEyebrow }}</span>
            <h3>{{ t.about.nowTitle }}</h3>
            <div class="now-status">{{ t.about.nowStatus }}</div>

            <dl class="facts-list">
              <div>
                <dt>{{ t.about.facts.experienceLabel }}</dt>
                <dd>{{ t.about.facts.experienceValue }}</dd>
              </div>
              <div>
                <dt>{{ t.about.facts.locationLabel }}</dt>
                <dd>{{ t.about.facts.locationValue }}</dd>
              </div>
              <div>
                <dt>{{ t.about.facts.languagesLabel }}</dt>
                <dd>{{ t.about.facts.languagesValue }}</dd>
              </div>
              <div>
                <dt>{{ t.about.facts.focusLabel }}</dt>
                <dd>{{ t.about.facts.focusValue }}</dd>
              </div>
            </dl>
          </aside>

          <article class="bento-card bento-timeline spotlight-card" @mousemove="onPointerMove">
            <div class="timeline-head">
              <span class="mini-eyebrow">{{ t.about.timelineEyebrow }}</span>
              <h3>{{ t.about.timelineTitle }}</h3>
            </div>
            <TimeLine />
          </article>
        </div>
      </div>
    </section>

    <div class="wrap"><div class="divider" /></div>

    <!-- 03: SKILLS -->
    <section id="skills" class="block">
      <div class="wrap">
        <span class="eyebrow">{{ t.skills.eyebrow }}</span>
        <h2 class="section-title">{{ t.skills.title }}</h2>
        <p class="section-sub">{{ t.skills.subtitle }}</p>
        <skills />
      </div>
    </section>

    <div class="wrap"><div class="divider" /></div>

    <!-- 04: CONTACT / OUTRO -->
    <section id="contact" class="block contact">
      <div class="wrap">
        <Nebula />
        <span class="eyebrow">{{ t.contact.eyebrow }}</span>
        <h2>{{ t.contact.title }}</h2>
        <p>{{ t.contact.subtitle }}</p>

        <div class="contact-actions">
          <a class="btn btn-primary" :href="`mailto:${CONTACT.email}`">
            {{ t.contact.emailBtn }} →
          </a>
          <button class="btn btn-secondary" type="button" @click="onCopyEmail">
            {{ t.contact.copyBtn }}
          </button>
          <a class="btn btn-ghost" :href="CONTACT.github" rel="noopener" target="_blank">
            {{ t.contact.githubBtn }} ↗
          </a>
          <router-link class="btn btn-ghost" to="/cv">
            {{ t.contact.cvBtn }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
  import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { useRoute } from 'vue-router'
  import meWebp from '@/assets/me.webp'
  import { useCopyEmail } from '@/composables/useCopyEmail'
  import { useI18n } from '@/composables/useI18n'
  import { useSpotlight } from '@/composables/useSpotlight'
  import { CONTACT } from '@/data/portfolio'

  const route = useRoute()
  const { t } = useI18n()
  const { onPointerMove } = useSpotlight()
  const { copyEmail } = useCopyEmail()

  const wuppertalTime = ref('')
  let clockTimer: ReturnType<typeof setInterval> | undefined

  const updateClock = (): void => {
    try {
      wuppertalTime.value = new Intl.DateTimeFormat('de-DE', {
        timeZone: CONTACT.timezone,
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date())
    } catch {
      wuppertalTime.value = 'CET'
    }
  }

  const tiltX = ref(0)
  const tiltY = ref(0)
  const prefersReducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const portholeTransform = computed<{ transform: string }>(() => ({
    transform: prefersReducedMotion
      ? 'none'
      : `perspective(900px) rotateX(${tiltX.value.toFixed(2)}deg) rotateY(${tiltY.value.toFixed(2)}deg)`,
  }))

  const onPortholeMove = (event: MouseEvent): void => {
    onPointerMove(event)
    if (prefersReducedMotion) return
    const target = event.currentTarget as HTMLElement | null
    if (!target) return
    const rect = target.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    tiltX.value = -ny * 7
    tiltY.value = nx * 7
  }

  const resetPortholeTilt = (): void => {
    tiltX.value = 0
    tiltY.value = 0
  }

  const onCopyEmail = (): void => {
    void copyEmail()
  }

  const scrollToSection = (sectionId: string): void => {
    const element = document.getElementById(sectionId)
    if (element && typeof element.scrollIntoView === 'function') {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }
  }

  onMounted(() => {
    updateClock()
    clockTimer = setInterval(updateClock, 30000)
    if (route.hash) {
      scrollToSection(route.hash.slice(1))
    }
  })

  onBeforeUnmount(() => {
    if (clockTimer) clearInterval(clockTimer)
  })

  watch(() => route.hash, newHash => {
    if (newHash) {
      scrollToSection(newHash.slice(1))
    }
  })
</script>

<style scoped>
/* ---------- Hero ---------- */
.hero {
  min-height: min(92vh, 820px);
  display: flex;
  align-items: center;
  padding: 120px 0 72px;
  position: relative;
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(280px, 0.78fr);
  gap: 40px;
  align-items: center;
  width: 100%;
}

.telemetry-bar {
  margin-bottom: 18px;
}

.availability-pill {
  color: var(--ink);
  border-color: var(--hairline-strong);
}

.status-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--aurora-teal);
  box-shadow: 0 0 0 4px var(--teal-soft);
}

.telemetry-coords {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.14em;
  color: var(--ink-faint);
  margin-bottom: 14px;
}

.telemetry-coords b {
  color: var(--aurora-teal);
  font-weight: 400;
}

.hero h1 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.8rem, 6vw, 4.5rem);
  line-height: 0.96;
  letter-spacing: -0.035em;
  margin: 0 0 18px;
  color: var(--ink);
}

.role {
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2.2vw, 1.5rem);
  line-height: 1.38;
  color: var(--ink);
  max-width: 34ch;
  margin: 0 0 14px;
}

.role .mark {
  color: var(--signal);
  font-weight: 600;
  background: linear-gradient(transparent 66%, var(--signal-soft) 66%);
  padding: 0 3px;
}

.hero-sub {
  color: var(--ink-dim);
  font-size: 0.98rem;
  line-height: 1.65;
  max-width: 52ch;
  margin: 0;
}

.cta-row {
  display: flex;
  gap: 10px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.cta-row .btn {
  padding: 11px 15px;
  font-size: 0.74rem;
  letter-spacing: 0.06em;
  white-space: nowrap;
}

/* ---------- Porthole Card ---------- */
.porthole-card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.card-corners span {
  position: absolute;
  width: 10px;
  height: 10px;
  border: 1.5px solid var(--signal);
  opacity: 0.55;
}

.card-corners span:nth-child(1) { top: 10px; left: 10px; border-right: 0; border-bottom: 0; }
.card-corners span:nth-child(2) { top: 10px; right: 10px; border-left: 0; border-bottom: 0; }
.card-corners span:nth-child(3) { bottom: 10px; left: 10px; border-right: 0; border-top: 0; }
.card-corners span:nth-child(4) { bottom: 10px; right: 10px; border-left: 0; border-top: 0; }

.porthole-meta,
.porthole-foot {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  color: var(--ink-faint);
}

.meta-live {
  color: var(--aurora-teal);
}

.porthole {
  position: relative;
  width: min(280px, 78%);
  aspect-ratio: 1;
  margin: 6px auto;
  user-select: none;
  pointer-events: none;
  transition: transform 0.2s ease-out;
}

.ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid var(--hairline-strong);
  box-shadow: 0 0 0 1px var(--signal-soft), inset 0 0 48px var(--signal-soft);
}

.ring.outer {
  inset: -14px;
  border-style: dashed;
  opacity: 0.55;
  animation: spin 60s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.disc {
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  overflow: hidden;
  background: radial-gradient(120% 120% at 30% 20%, #2a3566 0%, #131836 45%, #0a0e1c 100%);
}

.disc .figure {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scroll-hint {
  position: absolute;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.2em;
  color: var(--ink-faint);
  text-transform: uppercase;
  text-decoration: none;
}

.scroll-hint::after {
  content: '';
  display: block;
  width: 1px;
  height: 26px;
  margin: 6px auto 0;
  background: linear-gradient(var(--signal), transparent);
}

/* ---------- Bento About ---------- */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 20px;
}

.bento-card {
  padding: 28px;
}

.bento-story {
  grid-column: span 7;
}

.bento-now {
  grid-column: span 5;
}

.bento-timeline {
  grid-column: span 12;
}

.lede {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: clamp(1.2rem, 2.2vw, 1.56rem);
  line-height: 1.42;
  letter-spacing: -0.015em;
  color: var(--ink);
  margin: 0;
}

.lede em {
  font-style: normal;
  color: var(--signal);
}

.about-body {
  margin-top: 20px;
}

.about-body p {
  color: var(--ink-dim);
  line-height: 1.68;
  margin: 0 0 14px;
}

.about-body p:last-child {
  margin-bottom: 0;
}

.mini-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--signal);
}

.bento-now h3,
.timeline-head h3 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 6px 0 12px;
  color: var(--ink);
}

.now-status {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--aurora-teal);
  background: var(--teal-soft);
  border: 1px solid var(--hairline);
  border-radius: 9px;
  padding: 8px 12px;
  margin-bottom: 18px;
}

.facts-list {
  margin: 0;
  display: grid;
  gap: 12px;
}

.facts-list div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--hairline);
}

.facts-list div:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.facts-list dt {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-faint);
}

.facts-list dd {
  margin: 0;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--ink);
  text-align: right;
}

.timeline-head {
  margin-bottom: 20px;
}

/* ---------- Contact ---------- */
.contact {
  text-align: center;
}

.contact .eyebrow {
  margin-bottom: 10px;
}

.contact h2 {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(1.9rem, 4vw, 2.8rem);
  letter-spacing: -0.025em;
  color: var(--ink);
  margin: 0;
}

.contact p {
  color: var(--ink-dim);
  max-width: 50ch;
  line-height: 1.65;
  margin: 14px auto 30px;
}

.contact-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .scroll-hint {
    display: none;
  }

  .hero {
    min-height: auto;
    padding: 110px 0 56px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .bento-story,
  .bento-now {
    grid-column: span 12;
  }
}
</style>
