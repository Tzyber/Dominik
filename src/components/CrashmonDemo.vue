<template>
  <section class="crashmon-demo spotlight-card" @mousemove="onPointerMove">
    <div class="demo-header">
      <div>
        <span class="demo-eyebrow">{{ t.crashmonDemo.eyebrow }}</span>
        <h3 class="demo-title">{{ t.crashmonDemo.title }}</h3>
        <p class="demo-sub">{{ t.crashmonDemo.subtitle }}</p>
      </div>
      <span class="user-badge">{{ t.crashmonDemo.badgeUserMode }}</span>
    </div>

    <div class="demo-toolbar">
      <div :aria-label="t.crashmonDemo.scenariosAria" class="scenario-tabs" role="tablist">
        <button
          v-for="scenario in CRASHMON_SCENARIOS"
          :key="scenario.id"
          :aria-selected="activeScenarioId === scenario.id"
          :class="['tab-btn', { active: activeScenarioId === scenario.id }]"
          role="tab"
          type="button"
          @click="activeScenarioId = scenario.id"
        >
          <span :class="['sev-dot', scenario.severity]" />
          {{ l(scenario.label) }}
        </button>
      </div>

      <div :aria-label="t.crashmonDemo.viewModeAria" class="mode-switch" role="group">
        <button
          :aria-pressed="mode === 'report'"
          :class="['mode-btn', { active: mode === 'report' }]"
          type="button"
          @click="mode = 'report'"
        >
          {{ t.crashmonDemo.modeReport }}
        </button>
        <button
          :aria-pressed="mode === 'raw'"
          :class="['mode-btn', { active: mode === 'raw' }]"
          type="button"
          @click="mode = 'raw'"
        >
          {{ t.crashmonDemo.modeRaw }}
        </button>
      </div>
    </div>

    <div class="inspector-window">
      <div class="window-chrome">
        <div aria-hidden="true" class="chrome-dots">
          <span />
          <span />
          <span />
        </div>
        <span class="chrome-title">
          crashmon-gui · {{ activeScenario.unit }} · {{ activeScenario.signal }}
        </span>
        <span :class="['sev-pill', activeScenario.severity]">
          {{ activeScenario.severity.toUpperCase() }}
        </span>
      </div>

      <div v-if="mode === 'report'" class="report-view">
        <div class="report-summary">
          <span class="meta-label">{{ t.crashmonDemo.componentLabel }}: <code>{{ activeScenario.component }}</code></span>
          <p class="summary-text">{{ l(activeScenario.summary) }}</p>
        </div>

        <div class="report-grid">
          <div class="diag-box">
            <span class="diag-label">{{ t.crashmonDemo.causeLabel }}</span>
            <p>{{ l(activeScenario.rootCause) }}</p>
          </div>
          <div class="diag-box action">
            <span class="diag-label">{{ t.crashmonDemo.actionLabel }}</span>
            <p>{{ l(activeScenario.recommendation) }}</p>
          </div>
        </div>
      </div>

      <pre v-else class="raw-view"><code><span
        v-for="(line, idx) in activeScenario.rawJournalLines"
        :key="idx"
        class="log-line"
      >{{ line }}
</span></code></pre>
    </div>
  </section>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useI18n } from '@/composables/useI18n'
  import { useSpotlight } from '@/composables/useSpotlight'
  import { CRASHMON_SCENARIOS } from '@/data/portfolio'
  import type { CrashScenario } from '@/data/types'

  const { t, l } = useI18n()
  const { onPointerMove } = useSpotlight()

  const activeScenarioId = ref<string>(CRASHMON_SCENARIOS[0].id)
  const mode = ref<'report' | 'raw'>('report')

  const activeScenario = computed<CrashScenario>(() =>
    CRASHMON_SCENARIOS.find(s => s.id === activeScenarioId.value) ?? CRASHMON_SCENARIOS[0]
  )
</script>

<style scoped>
.crashmon-demo {
  margin-top: 28px;
  padding: 26px;
}

.demo-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}

.demo-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--aurora-teal);
}

.demo-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--ink);
  margin: 6px 0 6px;
}

.demo-sub {
  color: var(--ink-dim);
  font-size: 0.9rem;
  margin: 0;
  max-width: 62ch;
}

.user-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--aurora-teal);
  background: var(--teal-soft);
  border: 1px solid var(--hairline);
  padding: 5px 10px;
  border-radius: 999px;
  white-space: nowrap;
}

.demo-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 20px 0 14px;
}

.scenario-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  padding: 7px 12px;
  border-radius: 9px;
  border: 1px solid var(--hairline);
  background: var(--panel-2);
  color: var(--ink-dim);
  cursor: pointer;
  transition: border-color 0.16s, color 0.16s, background 0.16s;
}

.tab-btn.active,
.tab-btn:hover {
  color: var(--ink);
  border-color: var(--signal);
  background: var(--signal-soft);
}

.sev-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}

.sev-dot.critical {
  background: var(--aurora);
}

.sev-dot.warning {
  background: var(--warning);
}

.mode-switch {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  border: 1px solid var(--hairline);
  background: var(--deep);
}

.mode-btn {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.05em;
  padding: 6px 12px;
  border-radius: 7px;
  border: 0;
  background: transparent;
  color: var(--ink-dim);
  cursor: pointer;
  transition: background 0.16s, color 0.16s;
}

.mode-btn.active {
  background: var(--signal);
  color: var(--on-signal);
}

.inspector-window {
  border-radius: 14px;
  border: 1px solid var(--hairline-strong);
  background: var(--deep);
  overflow: hidden;
}

.window-chrome {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--hairline);
  background: var(--panel-2);
}

.chrome-dots {
  display: inline-flex;
  gap: 6px;
}

.chrome-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--hairline-strong);
}

.chrome-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-dim);
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sev-pill {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  padding: 2px 8px;
  border-radius: 999px;
}

.sev-pill.critical {
  color: var(--aurora);
  background: var(--aurora-soft);
}

.sev-pill.warning {
  color: var(--warning);
  background: var(--warning-soft);
}

.report-view {
  padding: 18px;
}

.meta-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-dim);
}

.meta-label code {
  color: var(--aurora-teal);
  font-family: var(--font-mono);
}

.summary-text {
  font-size: 0.96rem;
  font-weight: 500;
  color: var(--ink);
  margin: 8px 0 16px;
  line-height: 1.55;
}

.report-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.diag-box {
  padding: 14px 16px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--hairline);
}

.diag-box.action {
  border-color: var(--hairline-strong);
}

.diag-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--signal);
  margin-bottom: 6px;
}

.diag-box.action .diag-label {
  color: var(--aurora-teal);
}

.diag-box p {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.6;
  color: var(--ink-dim);
}

.raw-view {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.65;
  color: var(--ink-dim);
  background: rgba(3, 5, 12, 0.45);
}

[data-theme='light'] .raw-view {
  background: #0f1529;
  color: #d6def5;
}

.log-line {
  display: block;
}

@media (max-width: 760px) {
  .crashmon-demo {
    padding: 18px;
  }

  .report-grid {
    grid-template-columns: 1fr;
  }
}
</style>
