<template>
  <div class="timeline">
    <div
      v-for="event in TIMELINE_EVENTS"
      :key="event.title"
      :class="['tl-item', { now: event.now }]"
    >
      <div class="tl-head">
        <span class="tl-date">{{ event.date }}</span>
        <span class="tl-role">{{ l(event.role) }}</span>
      </div>
      <div class="tl-title">
        {{ event.title }}
      </div>
      <div class="tl-desc">
        {{ l(event.description) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useI18n } from '@/composables/useI18n'
  import { TIMELINE_EVENTS } from '@/data/portfolio'

  const { l } = useI18n()
</script>

<style scoped>
.timeline {
  border-left: 1px solid var(--hairline-strong);
  padding-left: 24px;
}

.tl-item {
  position: relative;
  padding-bottom: 24px;
}

.tl-item:last-child {
  padding-bottom: 0;
}

.tl-item::before {
  content: '';
  position: absolute;
  left: -29px;
  top: 6px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--deep);
  border: 1.5px solid var(--signal);
  box-shadow: 0 0 0 3px var(--void);
}

.tl-item.now::before {
  background: var(--aurora-teal);
  border-color: var(--aurora-teal);
  box-shadow: 0 0 12px var(--aurora-teal);
}

.tl-head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tl-date {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--signal);
}

.tl-item.now .tl-date {
  color: var(--aurora-teal);
}

.tl-role {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--ink-faint);
  border: 1px solid var(--hairline);
  padding: 2px 8px;
  border-radius: 999px;
}

.tl-title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.04rem;
  margin-top: 4px;
  color: var(--ink);
}

.tl-desc {
  color: var(--ink-dim);
  font-size: 0.9rem;
  line-height: 1.55;
  margin-top: 2px;
}
</style>
