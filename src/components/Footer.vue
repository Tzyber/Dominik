<template>
  <footer class="site-footer no-print">
    <div class="wrap footer-inner">
      <div class="footer-left">
        <div class="fnote">{{ t.footer.note }}</div>
        <div class="copy">© {{ new Date().getFullYear() }} · DOMINIK DÖRRIER · WUPPERTAL</div>
      </div>

      <div class="footer-links">
        <a :href="CONTACT.github" rel="noopener" target="_blank">GitHub</a>
        <a :href="`mailto:${CONTACT.email}`">{{ t.footer.email }}</a>
        <router-link to="/cv">{{ t.footer.cv }}</router-link>
        <span class="sep">/</span>
        <router-link to="/impressum">{{ t.footer.imprint }}</router-link>
        <router-link to="/datenschutz">{{ t.footer.privacy }}</router-link>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
  import { useI18n } from '@/composables/useI18n'
  import { CONTACT } from '@/data/portfolio'

  const { t } = useI18n()
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--hairline);
  padding: 36px 0;
  position: relative;
  z-index: 2;
  background: var(--void);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.fnote {
  font-size: 0.84rem;
  color: var(--ink-dim);
}

.copy {
  margin-top: 6px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--ink-faint);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.06em;
}

.footer-links a {
  color: var(--ink-dim);
  text-decoration: none;
  transition: color 0.18s;
}

.footer-links a:hover {
  color: var(--signal);
}

.sep {
  color: var(--ink-faint);
}

@media (max-width: 720px) {
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
