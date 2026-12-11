# Dominik Dörrier — Web & Systems Developer

Personal developer portfolio, interactive CV, and architecture case studies for **Dominik Dörrier** (Wuppertal, DE).

🌐 **Live:** [dominik-webdeveloper.com](https://dominik-webdeveloper.com)

## Focus & Flagship Work

I build modern frontend & fullstack web applications alongside native Linux desktop and systems tooling:

- **Web & Frontend:** TypeScript, Vue 3 (Composition API), Pinia, Vue Router, CSS/SCSS, Vitest
- **Systems & Desktop:** Rust, Tauri v2, `egui`, Linux (`systemd` / `journald`), Node.js

### Featured Projects on This Site

- **[Protium](https://github.com/Tzyber/Protium)** — Lightweight Linux desktop app for Steam & Proton housekeeping (library overview with ProtonDB ratings, GE-Proton management, structured error handling). Built with a **Tauri v2** shell, **Vue 3 / TypeScript** UI, and a UI-free, unit-tested **Rust** core.
- **[Crashmon](https://github.com/Tzyber/crashmon)** — Unprivileged Linux crash daemon in **Rust** monitoring `systemd-journald` for OOM kills, GPU hangs, and segfaults, turning raw journal events into readable reports inside a native **egui** desktop UI (interactive inspector included on the site).

## Portfolio Architecture

- **Framework:** Vue 3 (`<script setup lang="ts">`) + TypeScript (strict mode) + Pinia + file-based routing (`unplugin-vue-router`)
- **Styling:** Custom CSS design tokens & Bento/Grid layout with zero external UI framework overhead
- **UX Features:**
  - Dual theme (**Deep Space** dark & **Blueprint Light**) + optional Canvas 2D starfield and 3D telemetry orb
  - **DE / EN** localization (`src/data/i18n.ts`)
  - **`⌘K` / `Ctrl+K` Command Palette** for quick navigation, theme/language toggles, and case studies
  - Architecture deep-dive pages (`/projects/protium`, `/projects/crashmon`) and interactive `journalctl` log inspector
  - Print-optimized A4 CV at `/cv`
  - Self-hosted `@fontsource` fonts (Space Grotesk, Inter, Space Mono) for GDPR compliance
- **Testing:** Unit & component test suite with **Vitest** and `@vue/test-utils`

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Run unit tests
npm run test:unit

# Lint TypeScript & Vue files
npm run lint

# Type-check and create production build
npm run build
```
