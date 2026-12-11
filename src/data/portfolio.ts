import crashmonImg from '@/assets/crashmon.webp'
import netflixImg from '@/assets/netflix.webp'
import portfolioImg from '@/assets/portfolio.webp'
import protiumImg from '@/assets/protium_picture.webp'
import twitchbotImg from '@/assets/twitchbot.webp'
import type {
  CrashScenario,
  Project,
  SkillGroup,
  TimelineEvent,
} from './types'

export const CONTACT = {
  name: 'Dominik Dörrier',
  email: 'mail@dominik-webdeveloper.com',
  github: 'https://github.com/Tzyber',
  location: 'Wuppertal, DE',
  coordinates: '51.26°N 7.15°E',
  timezone: 'Europe/Berlin',
} as const

export const FEATURED_PROJECTS: Project[] = [
  {
    slug: 'protium',
    num: 'P-01',
    year: '2026',
    title: 'Protium',
    category: 'systems',
    featured: true,
    image: protiumImg,
    summary: {
      de: 'Schlanke Linux-Desktop-App für Steam- & Proton-Verwaltung: Bibliothek mit ProtonDB-Ratings, GE-Proton-Versionsmanagement und sauberem Fehlerhandling. Tauri-v2-Shell mit UI-freiem, unit-getestetem Rust-Kern.',
      en: 'A lightweight Linux desktop app for Steam/Proton housekeeping: library overview with ProtonDB ratings, GE-Proton version management, and clean error handling. Tauri v2 shell with a UI-free, unit-tested Rust core.',
    },
    tags: ['TypeScript', 'Vue', 'Rust', 'Tauri'],
    metrics: [
      { de: 'Tauri v2 Shell', en: 'Tauri v2 Shell' },
      { de: 'UI-freier Rust-Core', en: 'UI-free Rust Core' },
      { de: 'Unit-getestet', en: 'Unit-tested' },
    ],
    links: [
      {
        text: { de: 'Quellcode', en: 'Code' },
        url: 'https://github.com/Tzyber/Protium',
      },
    ],
    caseStudy: {
      tagline: {
        de: 'Native Desktop-Ergonomie trifft testbare Rust-Systemarchitektur',
        en: 'Native desktop ergonomics backed by a testable Rust core',
      },
      role: {
        de: 'Architektur, Rust-Core & Vue-Frontend',
        en: 'Architecture, Rust Core & Vue Frontend',
      },
      platform: 'Linux · Tauri v2 · Vue 3',
      problem: {
        de: 'Wer unter Linux mit Steam Play spielt, jongliert ständig zwischen lokalen Steam-Bibliotheksdateien (VDF), Proton-Prefixen, ProtonDB-Kompatibilitätsberichten und manuellen GE-Proton-Downloads. Bestehende Werkzeuge mischen Geschäftslogik oft direkt in UI-Events – schwer wartbar, kaum automatisiert testbar.',
        en: 'Managing Steam Play on Linux means juggling local VDF library manifests, Proton prefixes, ProtonDB compatibility ratings, and GE-Proton releases. Existing helpers frequently couple filesystem mutations straight to UI handlers, making error recovery and testing brittle.',
      },
      architectureSummary: {
        de: 'Protium trennt strikt zwischen reaktiver Vue-3-/TypeScript-Oberfläche und einem eigenständigen Rust-Core-Crate ohne Tauri- oder UI-Abhängigkeit. Tauri v2 fungiert lediglich als dünne IPC-Brücke mit typisierten Commands und strukturierten Fehlermodellen.',
        en: 'Protium strictly isolates a pure Rust domain crate from the Tauri runtime and the Vue 3 / TypeScript UI. Tauri v2 acts solely as a thin, typed IPC transport layer with explicit error serialization.',
      },
      architectureNodes: [
        {
          id: 'ui',
          label: 'Vue 3 + TypeScript',
          sublabel: 'Reactive UI · Typed IPC invoke',
          accent: 'signal',
        },
        {
          id: 'ipc',
          label: 'Tauri v2 Bridge',
          sublabel: 'Thin command layer · DTO mapping',
          accent: 'teal',
        },
        {
          id: 'core',
          label: 'UI-free Rust Core',
          sublabel: 'VDF parser · Version diff · Unit tests',
          accent: 'signal',
        },
        {
          id: 'io',
          label: 'Steam FS & ProtonDB',
          sublabel: 'Local prefixes · GE-Proton releases',
          accent: 'aurora',
        },
      ],
      decisions: [
        {
          title: {
            de: 'UI-freier Rust-Core zuerst',
            en: 'UI-free Rust core first',
          },
          detail: {
            de: 'Parser für Steam-Manifeste, Versionsabgleich und Prefix-Validierung laufen komplett ohne GUI-State. So lassen sich alle kritischen Pfade per cargo test deterministisch testen.',
            en: 'Steam manifest parsing, version comparison, and prefix validation have zero dependency on windowing or Tauri state, allowing fast deterministic unit tests via cargo test.',
          },
        },
        {
          title: {
            de: 'Strukturierte, nutzerlesbare Fehler statt stillem Scheitern',
            en: 'Structured, recoverable error boundaries',
          },
          detail: {
            de: 'Dateisystem-, Netzwerk- und JSON-Fehler werden im Rust-Core in domänenspezifische Fehlertypen übersetzt und im Frontend klar mit Kontext angezeigt.',
            en: 'Filesystem, archive, and network errors map to typed domain errors in Rust and surface as actionable states in the Vue UI rather than silent failures.',
          },
        },
        {
          title: {
            de: 'Schlankes Web-Frontend statt schwerer Runtime',
            en: 'Lightweight web frontend over native shell',
          },
          detail: {
            de: 'Vue 3 + TypeScript liefert schnelle Filterung großer Spielelisten und geringe Ressourcenlast, während Tauri den Speicherbedarf gegenüber Electron deutlich drückt.',
            en: 'Vue 3 and TypeScript provide snappy filtering across large game libraries while Tauri keeps binary size and idle RAM usage minimal compared to Electron.',
          },
        },
      ],
      outcome: {
        de: 'Ein wartbares Desktop-Werkzeug, das Web-UI-Handwerk (Vue, TypeScript) und systemnahe Entwicklung (Rust, Dateisystem-Safety, Fehlerbehandlung) in einer klaren Schichtenarchitektur verbindet.',
        en: 'A maintainable Linux desktop utility proving how frontend craftsmanship (Vue, TypeScript) pairs cleanly with systems programming (Rust, safe FS operations, structured errors).',
      },
    },
  },
  {
    slug: 'crashmon',
    num: 'P-02',
    year: '2026',
    title: 'Crashmon',
    category: 'systems',
    featured: true,
    image: crashmonImg,
    summary: {
      de: 'Ein Linux-Crash-Daemon, der das systemd-Journal auf Programmabstürze, OOM-Kills und GPU-Hangs überwacht und sie in verständliche Berichte samt Erklärungen übersetzt. Inklusive Desktop-GUI und ohne Root-Rechte.',
      en: 'A Linux crash daemon that keeps an eye on the systemd journal for crashes, OOM kills and GPU hangs, and turns them into readable reports with explanations. Desktop GUI included, no root access needed.',
    },
    tags: ['Rust', 'egui', 'systemd', 'Linux'],
    metrics: [
      { de: 'Kein Root nötig', en: 'Zero Root Access' },
      { de: 'systemd journald', en: 'systemd journald' },
      { de: 'egui Desktop GUI', en: 'egui Desktop GUI' },
    ],
    links: [
      {
        text: { de: 'Quellcode', en: 'Code' },
        url: 'https://github.com/Tzyber/crashmon',
      },
    ],
    caseStudy: {
      tagline: {
        de: 'Kryptische Kernel- & systemd-Logs in Sekunden verständlich gemacht',
        en: 'Turning cryptic kernel and systemd journal crashes into clear diagnostics',
      },
      role: {
        de: 'Daemon-Design, Regel-Engine & egui-Oberfläche',
        en: 'Daemon Design, Rule Engine & egui Interface',
      },
      platform: 'Linux · Rust · systemd · egui',
      problem: {
        de: 'Wenn unter Linux ein Spiel abstürzt, der OOM-Killer zuschlägt oder ein GPU-Ring zurückgesetzt wird, landen die Hinweise tief vergraben in tausenden Zeilen von journalctl. Für den Alltag fehlt ein leichtgewichtiger Wächter, der Vorfälle automatisch erkennt und einordnet.',
        en: 'When an app segfaults, the OOM killer intervenes, or a GPU ring resets on Linux, the evidence is buried in dense journalctl output. Everyday users lack a lightweight watcher that spots incidents and explains why they happened.',
      },
      architectureSummary: {
        de: 'Crashmon läuft als unprivilegierter User-Service im Hintergrund, liest Ereignisse aus dem systemd-Journal über User-Gruppenrechte, klassifiziert Muster über eine modulare Regel-Engine und bereitet die Ergebnisse in einer sofort startenden Rust/egui-Oberfläche auf.',
        en: 'Crashmon runs as an unprivileged user daemon, tails systemd journal events without root escalation, classifies failure signatures through a rule engine, and surfaces readable reports inside a native egui desktop window.',
      },
      architectureNodes: [
        {
          id: 'journal',
          label: 'systemd-journald',
          sublabel: 'User-scope event stream',
          accent: 'teal',
        },
        {
          id: 'watcher',
          label: 'Rust Watcher Daemon',
          sublabel: 'Low-overhead tailing · No root',
          accent: 'signal',
        },
        {
          id: 'rules',
          label: 'Classifier & Rules',
          sublabel: 'OOM · GPU hang · SIGSEGV',
          accent: 'aurora',
        },
        {
          id: 'egui',
          label: 'egui Desktop GUI',
          sublabel: 'Incident timeline · Action hints',
          accent: 'signal',
        },
      ],
      decisions: [
        {
          title: {
            de: 'Konsequent ohne Root-Rechte',
            en: 'Strictly unprivileged by design',
          },
          detail: {
            de: 'Über reguläre systemd-journal-Leserechte bleibt die Angriffsfläche minimal – kein sudo, kein privilegierter Systemdienst nötig.',
            en: 'Operating strictly with user journal read access minimizes privilege surface—no sudo prompts or root daemons required.',
          },
        },
        {
          title: {
            de: 'Native Immediate-Mode GUI mit egui',
            en: 'Instant native UI with egui',
          },
          detail: {
            de: 'Alles in einer einzigen, statischen Rust-Binary ohne Browser-Engine. Startet verzögerungsfrei, auch wenn das System gerade unter Speicherlast steht.',
            en: 'Ships in a single Rust binary without an embedded browser engine, launching instantaneously even when the desktop is recovering from memory pressure.',
          },
        },
        {
          title: {
            de: 'Mustererkennung + Klartext-Diagnose',
            en: 'Pattern matching paired with plain-language explanations',
          },
          detail: {
            de: 'Statt nur Rohtext zu filtern, ordnet Crashmon Kernel-Signaturen (z. B. drm:amdgpu_job_timedout oder Out of memory) direkt verständlichen Ursachen und nächsten Schritten zu.',
            en: 'Instead of just grepping text, Crashmon maps kernel signatures (amdgpu_job_timedout, Out of memory, SIGSEGV) to plain-language causes and concrete next steps.',
          },
        },
      ],
      outcome: {
        de: 'Praktische Systemsicherheit und Diagnosefähigkeit in reinem Rust: vom ressourcenschonenden Hintergrund-Daemon bis zur nativen Desktop-Anwendung.',
        en: 'Practical Linux observability in pure Rust—spanning low-overhead background monitoring, deterministic pattern matching, and native desktop UX.',
      },
    },
  },
]

export const ARCHIVE_PROJECTS: Project[] = [
  {
    slug: 'portfolio',
    num: 'L-01',
    year: '2026',
    title: 'Portfolio (Tactile Telemetry)',
    category: 'web',
    featured: false,
    image: portfolioImg,
    summary: {
      de: 'Diese Seite: eigenhändig neu gedacht in Vue 3, TypeScript, Pinia & reinem CSS — mit Dual-Theme, DE/EN-Umschaltung, ⌘K-Palette, Case Studies und interaktiver Crashmon-Demo.',
      en: 'This site: rebuilt from scratch in Vue 3, TypeScript, Pinia and custom CSS — featuring dual themes, DE/EN switching, a ⌘K command palette, case studies and an interactive Crashmon demo.',
    },
    tags: ['TypeScript', 'Vue', 'Pinia', 'Vitest'],
    links: [
      {
        text: { de: 'Quellcode', en: 'Code' },
        url: 'https://github.com/Tzyber/Dominik',
      },
    ],
  },
  {
    slug: 'twitch-chat-bot',
    num: 'L-02',
    year: '2024',
    title: 'Twitch Chat Bot',
    category: 'web',
    featured: false,
    image: twitchbotImg,
    summary: {
      de: 'Echtzeit-Twitch-Bot mit Express-Backend: reagiert automatisiert auf Subscriptions, Gifted Subs sowie Bit-Cheers und bringt ein interaktives Chat-Quiz für Streams mit.',
      en: 'A real-time Twitch chat bot powered by Node.js and Express that reacts to subscriptions, gifted subs and Bit cheers while doubling as an interactive quiz bot for streams.',
    },
    tags: ['JavaScript', 'Node.js', 'Express'],
    links: [
      {
        text: { de: 'Quellcode', en: 'Code' },
        url: 'https://github.com/Tzyber/twitchChatBot',
      },
    ],
  },
  {
    slug: 'netflix-clone',
    num: 'L-03',
    year: '2023',
    title: 'Netflix Clone (Orbit)',
    category: 'web',
    featured: false,
    image: netflixImg,
    summary: {
      de: 'UI-Nachbau im Streaming-Stil mit Fokus auf responsives Grid-Layout, Routing und sauberer Komponentenstruktur über alle Breakpoints.',
      en: 'A Netflix UI recreation (Orbit) exploring responsive grid layout, routing and structured component architecture across breakpoints.',
    },
    tags: ['TypeScript', 'Vue', 'Tailwind'],
    links: [
      {
        text: { de: 'Live-Demo', en: 'Demo' },
        url: 'https://tzyber.github.io/netflix-clone/',
      },
      {
        text: { de: 'Quellcode', en: 'Code' },
        url: 'https://github.com/Tzyber/netflix-clone',
      },
    ],
  },
]

export const ALL_PROJECTS: Project[] = [
  ...FEATURED_PROJECTS,
  ...ARCHIVE_PROJECTS,
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    eyebrow: '01 · Frontend & UI',
    title: {
      de: 'Web-Applikationen & Interfaces',
      en: 'Web Applications & Interfaces',
    },
    items: [
      {
        id: 'vue',
        name: 'Vue.js',
        filterTag: 'Vue',
        iconKey: 'vue',
        detail: {
          de: 'Composition API, Vue Router & komponentengetriebene UI',
          en: 'Composition API, Vue Router & component-driven UI',
        },
        projectSlugs: ['protium', 'portfolio', 'netflix-clone'],
      },
      {
        id: 'ts',
        name: 'TypeScript',
        filterTag: 'TypeScript',
        iconKey: 'ts',
        detail: {
          de: 'Strikte Typisierung, sichere Datenmodelle & IPC-Verträge',
          en: 'Strict typing, safe domain models & typed IPC contracts',
        },
        projectSlugs: ['protium', 'portfolio', 'netflix-clone'],
      },
      {
        id: 'pinia',
        name: 'Pinia',
        filterTag: 'Pinia',
        iconKey: 'pinia',
        detail: {
          de: 'Modularer App-State & persistierte UI-Präferenzen',
          en: 'Modular app state & persisted UI preferences',
        },
        projectSlugs: ['portfolio'],
      },
      {
        id: 'css',
        name: 'CSS / SCSS',
        filterTag: 'CSS / SCSS',
        iconKey: 'css',
        detail: {
          de: 'Design Tokens, Grid/Bento-Layouts, Motion & Print-Styles',
          en: 'Design tokens, grid/bento layouts, motion & print styles',
        },
        projectSlugs: ['portfolio', 'netflix-clone'],
      },
    ],
  },
  {
    id: 'systems',
    eyebrow: '02 · Systems & Desktop',
    title: {
      de: 'Systemnahe Entwicklung & Backend',
      en: 'Systems Tooling & Backend',
    },
    items: [
      {
        id: 'rust',
        name: 'Rust',
        filterTag: 'Rust',
        iconKey: 'rust',
        detail: {
          de: 'Speichersichere Core-Crates, Daemons & Fehlerbehandlung',
          en: 'Memory-safe core crates, daemons & error handling',
        },
        projectSlugs: ['protium', 'crashmon'],
      },
      {
        id: 'tauri',
        name: 'Tauri',
        filterTag: 'Tauri',
        iconKey: 'tauri',
        detail: {
          de: 'Schlanke Cross-Platform-Shells mit Vue-Frontend',
          en: 'Lightweight desktop shells paired with a Vue frontend',
        },
        projectSlugs: ['protium'],
      },
      {
        id: 'linux',
        name: 'Linux / systemd',
        filterTag: 'Linux',
        iconKey: 'linux',
        detail: {
          de: 'journald-Observability, User-Services & Steam/Proton-Tooling',
          en: 'journald observability, user services & Steam/Proton tooling',
        },
        projectSlugs: ['protium', 'crashmon'],
      },
      {
        id: 'node',
        name: 'Node.js',
        filterTag: 'Node.js',
        iconKey: 'node',
        detail: {
          de: 'Express-APIs, Event-Bots & Build-Tooling',
          en: 'Express services, event-driven bots & build tooling',
        },
        projectSlugs: ['twitch-chat-bot'],
      },
    ],
  },
  {
    id: 'quality',
    eyebrow: '03 · Quality & Workflow',
    title: {
      de: 'Testing, Architektur & Praxis',
      en: 'Testing, Architecture & Practice',
    },
    items: [
      {
        id: 'vitest',
        name: 'Vitest',
        filterTag: 'Vitest',
        iconKey: 'vitest',
        detail: {
          de: 'Unit-Tests, Komponenten-Specs & Build-Checks',
          en: 'Unit tests, component specs & build verification',
        },
        projectSlugs: ['portfolio'],
      },
      {
        id: 'git',
        name: 'Git',
        filterTag: 'Git',
        iconKey: 'git',
        detail: {
          de: 'Saubere Commit-Historie, Branching & Code-Reviews',
          en: 'Clean commit history, branching & code reviews',
        },
        projectSlugs: ['protium', 'crashmon', 'portfolio'],
      },
      {
        id: 'sap',
        name: 'SAP Foundation',
        filterTag: 'SAP',
        iconKey: 'sap',
        detail: {
          de: 'Zertifiziertes Enterprise-Prozesswissen (2026)',
          en: 'Certified enterprise process foundations (2026)',
        },
        projectSlugs: [],
      },
      {
        id: 'ai',
        name: 'AI-assisted Dev',
        filterTag: 'AI',
        iconKey: 'ai',
        detail: {
          de: 'Pragmatische LLM-Workflows mit strikter Code-Verifikation',
          en: 'Pragmatic LLM workflows paired with strict verification',
        },
        projectSlugs: ['protium', 'crashmon', 'portfolio'],
      },
    ],
  },
]

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    title: 'Freelance',
    role: {
      de: 'Selbstständiger Webentwickler',
      en: 'Independent Web Developer',
    },
    description: {
      de: 'Selbstständig als Webdesigner & Frontend-Entwickler für erste Kundenprojekte.',
      en: 'Self-employed as web designer & developer.',
    },
    date: '2018',
    now: false,
  },
  {
    title: 'Mammut Media',
    role: {
      de: 'Webdesign & Umsetzung',
      en: 'Web Design & Components',
    },
    description: {
      de: 'Webdesign sowie Entwicklung responsiver Seiten und Komponenten im Agenturumfeld.',
      en: 'Web design and component/site development for clients.',
    },
    date: '2018 – 2019',
    now: false,
  },
  {
    title: 'Docunite GmbH',
    role: {
      de: 'Solution Developer',
      en: 'Solution Developer',
    },
    description: {
      de: 'Solution Developer (Webentwicklung, Kundenlösungen & produktiver Betrieb).',
      en: 'Solution Developer (web development).',
    },
    date: '2020 – 2024',
    now: false,
  },
  {
    title: 'Umschulung',
    role: {
      de: 'FIAE · Fokus Anwendungsentwicklung',
      en: 'FIAE · Application Development',
    },
    description: {
      de: 'Umschulung zum Fachinformatiker für Anwendungsentwicklung — Vertiefung in Architektur, Testing & Systemprogrammierung.',
      en: 'Retraining as Fachinformatiker für Anwendungsentwicklung — deepening software architecture, testing & systems work.',
    },
    date: '2025 – 2026',
    now: true,
  },
  {
    title: 'SAP Foundation Level',
    role: {
      de: 'Zertifizierung',
      en: 'Certification',
    },
    description: {
      de: 'Enterprise-Prozesse, Systemgrundlagen und Geschäftsabläufe im SAP-Ökosystem.',
      en: 'Enterprise processes, system fundamentals, and business workflows in the SAP ecosystem.',
    },
    date: '2026',
    now: false,
  },
]

export const CRASHMON_SCENARIOS: CrashScenario[] = [
  {
    id: 'oom',
    label: {
      de: 'OOM Killer',
      en: 'OOM Killer',
    },
    unit: 'kernel · systemd-oomd',
    severity: 'critical',
    signal: 'SIGKILL · Out of memory',
    rawJournalLines: [
      'Dec 11 21:14:02 wuppertal-ws kernel: vite-node invoked oom-killer: gfp_mask=0x140dca(GFP_HIGHUSER_MOVABLE|__GFP_COMP), order=0, oom_score_adj=200',
      'Dec 11 21:14:02 wuppertal-ws kernel: oom-kill:constraint=CONSTRAINT_NONE,nodemask=(null),cpuset=/,mems_allowed=0,global_oom,task_memcg=/user.slice/user-1000.slice',
      'Dec 11 21:14:02 wuppertal-ws kernel: Out of memory: Killed process 18492 (rust-analyzer) total-vm:14820412kB, anon-rss:12184920kB, file-rss:1840kB',
      'Dec 11 21:14:03 wuppertal-ws systemd[1240]: app-jetbrains-idea.scope: A process of this unit has been killed by the OOM killer.',
    ],
    component: 'rust-analyzer (PID 18492)',
    summary: {
      de: 'Der Linux-Kernel hat den Prozess „rust-analyzer“ beendet, weil der freie Arbeitsspeicher (12,1 GB RSS) erschöpft war.',
      en: 'The Linux kernel terminated rust-analyzer because physical memory was exhausted (12.1 GB RSS consumed).',
    },
    rootCause: {
      de: 'Kein klassischer Programmierfehler: Mehrere parallele Build-/Indexing-Prozesse haben den physischen RAM plus Swap aufgebraucht, woraufhin oom-killer den größten Speicherverbraucher schützte.',
      en: 'Not a code crash: concurrent builds and indexing filled RAM and swap, triggering oom-killer to reclaim memory by terminating the top consumer.',
    },
    recommendation: {
      de: 'Parallele Cargo-Jobs begrenzen (CARGO_BUILD_JOBS), zram/Swap-Headroom prüfen oder schwere Workspace-Scans drosseln.',
      en: 'Cap parallel Cargo jobs (CARGO_BUILD_JOBS), verify zram/swap headroom, or exclude large artifact folders from indexing.',
    },
  },
  {
    id: 'gpu',
    label: {
      de: 'GPU Hang (amdgpu)',
      en: 'GPU Hang (amdgpu)',
    },
    unit: 'kernel · drm/amdgpu',
    severity: 'critical',
    signal: 'RING_TIMEOUT · GFX Reset',
    rawJournalLines: [
      'Dec 11 20:48:11 wuppertal-ws kernel: [drm:amdgpu_job_timedout [amdgpu]] *ERROR* ring gfx_0.0.0 timeout, signaled seq=4982104, emitted seq=4982106',
      'Dec 11 20:48:11 wuppertal-ws kernel: [drm:amdgpu_job_timedout [amdgpu]] *ERROR* Process information: process CyberGame.exe pid 24910 thread vkd3d_queue pid 24988',
      'Dec 11 20:48:12 wuppertal-ws kernel: amdgpu 0000:0c:00.0: amdgpu: GPU reset begin!',
      'Dec 11 20:48:13 wuppertal-ws kernel: amdgpu 0000:0c:00.0: amdgpu: GPU reset succeeded, trying to resume',
    ],
    component: 'amdgpu · ring gfx_0.0.0 (vkd3d_queue)',
    summary: {
      de: 'Die Grafikkarten-Warteschlange reagierte nicht mehr; der Kernel hat einen automatischen GPU-Reset durchgeführt.',
      en: 'The GPU graphics ring stopped responding; the kernel triggered a hardware reset and recovered.',
    },
    rootCause: {
      de: 'Ein DirectX12-zu-Vulkan-Compute-Job (vkd3d_queue, PID 24910) hat die Timeout-Schwelle überschritten — typisch bei Shader-Stalls oder instabilem Undervolting.',
      en: 'A DirectX12-to-Vulkan submission (vkd3d_queue, PID 24910) exceeded the shader watchdog timeout—commonly tied to shader hangs or aggressive GPU undervolting.',
    },
    recommendation: {
      de: 'Proton-/Mesa-Version prüfen (z. B. via Protium auf aktuelles GE-Proton wechseln) und GPU-Takt-/Spannungs-Profile auf Stock testen.',
      en: 'Test a newer Mesa/GE-Proton build (e.g. via Protium) and temporarily reset custom GPU voltage/clock offsets to stock.',
    },
  },
  {
    id: 'segfault',
    label: {
      de: 'Segfault (SIGSEGV)',
      en: 'Segfault (SIGSEGV)',
    },
    unit: 'systemd-coredump',
    severity: 'warning',
    signal: 'SIGSEGV · Code 11',
    rawJournalLines: [
      'Dec 11 19:03:45 wuppertal-ws kernel: media-thumbgen[9104]: segfault at 0000000000000018 ip 00007f91a20b4c12 sp 00007ffc9b120e10 error 4 in libavcodec.so.60[7f91a1d10000+920000]',
      'Dec 11 19:03:45 wuppertal-ws kernel: Code: 48 8b 47 18 48 85 c0 74 1c ...',
      'Dec 11 19:03:46 wuppertal-ws systemd-coredump[9112]: Process 9104 (media-thumbgen) of user 1000 dumped core.',
    ],
    component: 'media-thumbgen → libavcodec.so.60',
    summary: {
      de: 'Ungültiger Speicherzugriff (Null-Pointer-Offset +0x18) in der Codec-Bibliothek libavcodec.so.60.',
      en: 'Invalid memory read (near-null pointer offset +0x18) inside libavcodec.so.60.',
    },
    rootCause: {
      de: 'Der Thumbnail-Worker hat ein beschädigtes oder nicht initialisiertes Medien-Frame-Objekt ohne Null-Check an FFmpeg übergeben.',
      en: 'The thumbnail worker dereferenced an uninitialized or malformed frame struct before handing it off to FFmpeg.',
    },
    recommendation: {
      de: 'Auslösende Datei im Coredump-Kontext isolieren und ffmpeg/libavcodec Paketversion auf bekannte Regressionen prüfen.',
      en: 'Inspect the offending input file triggering media-thumbgen and check distro updates for libavcodec regressions.',
    },
  },
]
