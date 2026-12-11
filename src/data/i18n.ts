import type { Locale } from './types'

export interface UiCopy {
  nav: {
    work: string
    about: string
    skills: string
    cv: string
    contact: string
    commandHint: string
    starsOn: string
    starsOff: string
    themeLight: string
    themeDark: string
    menu: string
    close: string
    primaryNavAria: string
    switchLanguageAria: string
    openMenuAria: string
    closeMenuAria: string
  }
  hero: {
    availability: string
    eyebrow: string
    headlinePrefix: string
    headlineHighlight: string
    headlineSuffix: string
    subcopy: string
    primaryCta: string
    secondaryCta: string
    copyEmailCta: string
    emailCopied: string
    portholeRole: string
    portraitAlt: string
    scrollHint: string
  }
  projects: {
    eyebrow: string
    title: string
    subtitle: string
    filterAll: string
    filterSystems: string
    filterWeb: string
    filterTabsAria: string
    activeSkillPrefix: string
    clearFilter: string
    featuredLabel: string
    caseStudyCta: string
    archiveEyebrow: string
    archiveTitle: string
    emptyFilter: string
  }
  crashmonDemo: {
    eyebrow: string
    title: string
    subtitle: string
    scenariosAria: string
    viewModeAria: string
    modeReport: string
    modeRaw: string
    componentLabel: string
    causeLabel: string
    actionLabel: string
    badgeUserMode: string
  }
  about: {
    eyebrow: string
    title: string
    ledePrefix: string
    ledeEm: string
    ledeSuffix: string
    p1: string
    p2: string
    nowEyebrow: string
    nowTitle: string
    nowStatus: string
    facts: {
      experienceLabel: string
      experienceValue: string
      locationLabel: string
      locationValue: string
      languagesLabel: string
      languagesValue: string
      focusLabel: string
      focusValue: string
    }
    timelineEyebrow: string
    timelineTitle: string
  }
  skills: {
    eyebrow: string
    title: string
    subtitle: string
    projectsSingular: string
    projectsPlural: string
    filterHint: string
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    emailBtn: string
    copyBtn: string
    githubBtn: string
    cvBtn: string
  }
  caseStudy: {
    backToWork: string
    notFoundTitle: string
    notFoundText: string
    roleLabel: string
    platformLabel: string
    stackLabel: string
    problemTitle: string
    architectureTitle: string
    architectureDiagramAria: string
    decisionsTitle: string
    outcomeTitle: string
    interactiveTitle: string
    nextCaseStudy: string
  }
  cv: {
    backHome: string
    printBtn: string
    subtitle: string
    profileTitle: string
    profileText: string
    experienceTitle: string
    projectsTitle: string
    skillsTitle: string
    certsTitle: string
    languagesLabel: string
    languagesValue: string
    certLabel: string
    certValue: string
    locationLabel: string
    availabilityLabel: string
    availabilityValue: string
  }
  palette: {
    placeholder: string
    empty: string
    groupNavigate: string
    groupCaseStudies: string
    groupActions: string
    actionHome: string
    actionWork: string
    actionAbout: string
    actionSkills: string
    actionContact: string
    actionCv: string
    actionCopyEmail: string
    actionGithub: string
    actionToggleTheme: string
    actionToggleLocale: string
    actionToggleStars: string
    hintMove: string
    hintSelect: string
    hintClose: string
  }
  notFound: {
    eyebrow: string
    title: string
    subtitle: string
    pathLabel: string
    homeCta: string
    projectsCta: string
    cvCta: string
  }
  footer: {
    note: string
    email: string
    cv: string
    imprint: string
    privacy: string
  }
}

export const UI_COPY: Record<Locale, UiCopy> = {
  de: {
    nav: {
      work: 'Projekte',
      about: 'Über mich',
      skills: 'Stack',
      cv: 'Lebenslauf',
      contact: 'Kontakt',
      commandHint: 'Befehle',
      starsOn: 'Sterne an',
      starsOff: 'Sterne aus',
      themeLight: 'Blueprint Light',
      themeDark: 'Deep Space',
      menu: 'Menü',
      close: 'Schließen',
      primaryNavAria: 'Hauptnavigation',
      switchLanguageAria: 'Sprache auf Englisch wechseln',
      openMenuAria: 'Menü öffnen',
      closeMenuAria: 'Menü schließen',
    },
    hero: {
      availability: 'Offen für Frontend-, Fullstack- & Rust/Tauri-Rollen · Wuppertal / Remote',
      eyebrow: 'TELEMETRIE',
      headlinePrefix: 'Ich entwickle moderne ',
      headlineHighlight: 'Web-Apps & Linux-Desktop-Tools',
      headlineSuffix: ' mit TypeScript, Vue & Rust.',
      subcopy:
        'Seit 2018 im Web zu Hause — von produktiven Kundenlösungen bis zu getesteten Tauri- & systemd-Werkzeugen. Klare Architektur, spürbare Detailtiefe, kein unnötiger Ballast.',
      primaryCta: 'Projekte ansehen',
      secondaryCta: 'Lebenslauf',
      copyEmailCta: 'E-Mail kopieren',
      emailCopied: 'E-Mail-Adresse kopiert: mail@dominik-webdeveloper.com',
      portholeRole: 'DÖRRIER · DEV-01',
      portraitAlt: 'Porträt von Dominik Dörrier',
      scrollHint: 'Scrollen',
    },
    projects: {
      eyebrow: '01 — Ausgewählte Arbeit',
      title: 'Ausgewählte Projekte & Case Studies',
      subtitle:
        'Flaggschiff-Projekte mit tiefer Architektur-Analyse sowie kompakte Experimente aus dem Labor.',
      filterAll: 'Alle',
      filterSystems: 'Rust & Linux',
      filterWeb: 'Vue & TypeScript',
      filterTabsAria: 'Projekte nach Bereich filtern',
      activeSkillPrefix: 'Filter aktiv:',
      clearFilter: 'Zurücksetzen',
      featuredLabel: 'Flagship Case Study',
      caseStudyCta: 'Case Study lesen',
      archiveEyebrow: 'Lab & Archiv',
      archiveTitle: 'Weitere Builds & Experimente',
      emptyFilter: 'Keine Projekte für diesen Filter gefunden.',
    },
    crashmonDemo: {
      eyebrow: 'Live-Inspektor · Crashmon Core',
      title: 'Wie Crashmon kryptische Linux-Logs lesbar macht',
      subtitle:
        'Wähle einen echten Vorfall und schalte zwischen roher `journalctl`-Ausgabe und der strukturierten Crashmon-Diagnose um.',
      scenariosAria: 'Absturz-Szenarien',
      viewModeAria: 'Ansichtsmodus',
      modeReport: 'Crashmon-Bericht',
      modeRaw: 'Rohes journalctl',
      componentLabel: 'Betroffene Komponente',
      causeLabel: 'Warum ist das passiert?',
      actionLabel: 'Empfohlener nächster Schritt',
      badgeUserMode: 'user-mode · kein Root',
    },
    about: {
      eyebrow: '02 — Profil & Werdegang',
      title: 'Signal aus Wuppertal',
      ledePrefix: 'Mehrjährige Web-Praxis, aktuell in der ',
      ledeEm: 'Umschulung',
      ledeSuffix: ' zum Fachinformatiker für Anwendungsentwicklung — immer mit Fokus auf saubere Systeme.',
      p1: 'Mir liegt Wartbarkeit genauso am Herzen wie Design: klare Komponentengrenzen, strenge TypeScript-Modelle, testbare Cores und Oberflächen, die durchdacht statt überladen wirken.',
      p2: 'Vor meiner Umschulung habe ich sowohl freiberuflich als Webdesigner gearbeitet als auch vier Jahre lang als Solution Developer produktive Kundenanwendungen gebaut — ich kenne also Codebases jenseits von Übungsprojekten.',
      nowEyebrow: 'Aktueller Status',
      nowTitle: 'Woran ich 2026 arbeite',
      nowStatus: 'Fokus: FIAE · Rust/Tauri · Testbare Web-Architektur',
      facts: {
        experienceLabel: 'Praxis seit',
        experienceValue: '2018 · 4 J. Solution Dev',
        locationLabel: 'Standort',
        locationValue: 'Wuppertal · Hybrid / Remote',
        languagesLabel: 'Sprachen',
        languagesValue: 'Deutsch (Muttersprache) · Englisch',
        focusLabel: 'Schwerpunkt',
        focusValue: 'TypeScript · Vue · Rust · Linux',
      },
      timelineEyebrow: 'Stationen',
      timelineTitle: 'Werdegang 2018 – 2026',
    },
    skills: {
      eyebrow: '03 — Werkzeuge',
      title: 'Instrumente an Bord',
      subtitle:
        'Technologien, mit denen ich produktiv baue. Klicke auf einen Skill, um die passenden Projekte zu filtern.',
      projectsSingular: 'Projekt',
      projectsPlural: 'Projekte',
      filterHint: 'Zum Filtern klicken',
    },
    contact: {
      eyebrow: '04 — Kontakt',
      title: 'Lass uns etwas Solides bauen.',
      subtitle:
        'Du suchst Verstärkung fürs Frontend-, Fullstack- oder Desktop/Systems-Team? Ich freue mich auf ein Gespräch oder Feedback zu meinen Projekten.',
      emailBtn: 'E-Mail schreiben',
      copyBtn: 'Adresse kopieren',
      githubBtn: 'GitHub-Profil',
      cvBtn: 'Lebenslauf öffnen',
    },
    caseStudy: {
      backToWork: 'Zurück zur Übersicht',
      notFoundTitle: 'Case Study nicht gefunden',
      notFoundText: 'Dieses Projekt existiert nicht oder wurde verschoben.',
      roleLabel: 'Rolle',
      platformLabel: 'Plattform',
      stackLabel: 'Technologien',
      problemTitle: '01 — Problem & Ausgangslage',
      architectureTitle: '02 — Systemarchitektur',
      architectureDiagramAria: 'Architekturdiagramm',
      decisionsTitle: '03 — Zentrale Architekturentscheidungen',
      outcomeTitle: '04 — Ergebnis & Learnings',
      interactiveTitle: 'Interaktive Vorschau: Log-Klassifikation',
      nextCaseStudy: 'Nächste Case Study',
    },
    cv: {
      backHome: 'Zur Startseite',
      printBtn: 'Als PDF drucken / speichern',
      subtitle: 'Web- & Systementwickler (TypeScript · Vue · Rust)',
      profileTitle: 'Kurzprofil',
      profileText:
        'Entwickler aus Wuppertal mit praktischer Erfahrung seit 2018 (Freelance, Agentur, 4 Jahre Solution Developer bei Docunite GmbH) und aktueller Umschulung zum Fachinformatiker für Anwendungsentwicklung. Schwerpunkt auf sauberer Web-Architektur (TypeScript, Vue 3, Pinia, Vitest) sowie nativen Linux-Werkzeugen in Rust & Tauri.',
      experienceTitle: 'Berufserfahrung & Ausbildung',
      projectsTitle: 'Ausgewählte technische Projekte',
      skillsTitle: 'Technischer Stack',
      certsTitle: 'Qualifikationen & Sprachen',
      languagesLabel: 'Sprachen',
      languagesValue: 'Deutsch (Muttersprache), Englisch (fließend)',
      certLabel: 'Zertifizierung',
      certValue: 'SAP Foundation Level (2026)',
      locationLabel: 'Wohnort',
      availabilityLabel: 'Verfügbarkeit',
      availabilityValue: 'Offen für Einstieg / Praxisphasen (Hybrid / Remote)',
    },
    palette: {
      placeholder: 'Befehl, Projekt oder Seite suchen…',
      empty: 'Keine passenden Befehle gefunden.',
      groupNavigate: 'Navigation',
      groupCaseStudies: 'Case Studies',
      groupActions: 'Aktionen & Einstellungen',
      actionHome: 'Zur Startseite',
      actionWork: 'Zu den Projekten',
      actionAbout: 'Über mich & Werdegang',
      actionSkills: 'Zum Tech-Stack',
      actionContact: 'Zum Kontaktbereich',
      actionCv: 'Interaktiven Lebenslauf (CV) öffnen',
      actionCopyEmail: 'E-Mail-Adresse in Zwischenablage kopieren',
      actionGithub: 'GitHub-Profil (Tzyber) öffnen',
      actionToggleTheme: 'Farbschema wechseln (Deep Space / Blueprint Light)',
      actionToggleLocale: 'Sprache umschalten (DE / EN)',
      actionToggleStars: 'Sternenhimmel ein-/ausschalten',
      hintMove: 'Navigieren',
      hintSelect: 'Ausführen',
      hintClose: 'Schließen',
    },
    notFound: {
      eyebrow: '404 · SIGNAL VERLOREN',
      title: 'Seite nicht gefunden',
      subtitle: 'Die aufgerufene Adresse existiert nicht oder wurde verschoben.',
      pathLabel: 'Angefragter Pfad',
      homeCta: 'Zur Startseite',
      projectsCta: 'Projekte ansehen',
      cvCta: 'Lebenslauf',
    },
    footer: {
      note: 'Persönliches Entwickler-Portfolio & Bewerbungsunterlage.',
      email: 'E-Mail',
      cv: 'Lebenslauf',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
    },
  },
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      skills: 'Stack',
      cv: 'CV',
      contact: 'Contact',
      commandHint: 'Command',
      starsOn: 'Stars on',
      starsOff: 'Stars off',
      themeLight: 'Blueprint Light',
      themeDark: 'Deep Space',
      menu: 'Menu',
      close: 'Close',
      primaryNavAria: 'Primary navigation',
      switchLanguageAria: 'Switch language to German',
      openMenuAria: 'Open menu',
      closeMenuAria: 'Close menu',
    },
    hero: {
      availability: 'Open for Frontend, Fullstack & Rust/Tauri roles · Wuppertal / Remote',
      eyebrow: 'TELEMETRY',
      headlinePrefix: 'I build modern ',
      headlineHighlight: 'web apps & Linux desktop tools',
      headlineSuffix: ' with TypeScript, Vue & Rust.',
      subcopy:
        'Shipping for the web since 2018 — from real client software to tested Tauri & systemd tooling. Clean boundaries, crisp UI craft, zero unnecessary bloat.',
      primaryCta: 'Explore work',
      secondaryCta: 'Interactive CV',
      copyEmailCta: 'Copy email',
      emailCopied: 'Email copied: mail@dominik-webdeveloper.com',
      portholeRole: 'DÖRRIER · DEV-01',
      portraitAlt: 'Portrait of Dominik Dörrier',
      scrollHint: 'Scroll',
    },
    projects: {
      eyebrow: '01 — Selected Work',
      title: 'Featured Systems & Web Builds',
      subtitle:
        'Deep-dive flagship case studies alongside compact builds from the lab.',
      filterAll: 'All',
      filterSystems: 'Rust & Linux',
      filterWeb: 'Vue & TypeScript',
      filterTabsAria: 'Filter projects by domain',
      activeSkillPrefix: 'Filtered by:',
      clearFilter: 'Clear filter',
      featuredLabel: 'Flagship Case Study',
      caseStudyCta: 'Read case study',
      archiveEyebrow: 'Lab & Archive',
      archiveTitle: 'More Builds & Experiments',
      emptyFilter: 'No projects match the current filter.',
    },
    crashmonDemo: {
      eyebrow: 'Live Inspector · Crashmon Core',
      title: 'How Crashmon turns cryptic Linux logs into clear reports',
      subtitle:
        'Pick an incident below and toggle between raw `journalctl` output and Crashmon’s structured diagnosis.',
      scenariosAria: 'Crash scenarios',
      viewModeAria: 'View mode',
      modeReport: 'Crashmon Report',
      modeRaw: 'Raw journalctl',
      componentLabel: 'Affected Component',
      causeLabel: 'Why it happened',
      actionLabel: 'Recommended next step',
      badgeUserMode: 'user-mode · no root',
    },
    about: {
      eyebrow: '02 — Profile & Track',
      title: 'Signal from Wuppertal',
      ledePrefix: 'Years of hands-on web work, currently ',
      ledeEm: 'retraining',
      ledeSuffix: ' as a Fachinformatiker für Anwendungsentwicklung — focused on clean, resilient systems.',
      p1: 'I care about maintainability as much as visual polish: strict TypeScript domain models, UI-free testable cores, and interfaces that feel deliberate rather than decorated.',
      p2: 'Before retraining I worked both as a freelance web designer and for four years as a solution developer building production client applications — so I have shipped far beyond tutorial apps.',
      nowEyebrow: 'Current Telemetry',
      nowTitle: 'What I am focused on in 2026',
      nowStatus: 'Track: FIAE · Rust/Tauri · Testable Web Architecture',
      facts: {
        experienceLabel: 'Experience',
        experienceValue: '2018 · 4 yrs Solution Dev',
        locationLabel: 'Base',
        locationValue: 'Wuppertal · Hybrid / Remote',
        languagesLabel: 'Languages',
        languagesValue: 'German (Native) · English',
        focusLabel: 'Core Stack',
        focusValue: 'TypeScript · Vue · Rust · Linux',
      },
      timelineEyebrow: 'Timeline',
      timelineTitle: 'Career Track 2018 – 2026',
    },
    skills: {
      eyebrow: '03 — Toolkit',
      title: 'Instruments on board',
      subtitle:
        'Technologies I build and ship with. Click any skill to filter matching projects above.',
      projectsSingular: 'project',
      projectsPlural: 'projects',
      filterHint: 'Click to filter',
    },
    contact: {
      eyebrow: '04 — Contact',
      title: 'Let’s build something solid.',
      subtitle:
        'Looking for an engineer across Frontend, Fullstack, or Rust/Tauri desktop tooling? Always glad to talk shop or share details on my projects.',
      emailBtn: 'Send email',
      copyBtn: 'Copy address',
      githubBtn: 'GitHub Profile',
      cvBtn: 'Open CV',
    },
    caseStudy: {
      backToWork: 'Back to work',
      notFoundTitle: 'Case study not found',
      notFoundText: 'This project does not exist or may have moved.',
      roleLabel: 'Role',
      platformLabel: 'Platform',
      stackLabel: 'Stack',
      problemTitle: '01 — Problem & Context',
      architectureTitle: '02 — System Architecture',
      architectureDiagramAria: 'Architecture diagram',
      decisionsTitle: '03 — Key Engineering Decisions',
      outcomeTitle: '04 — Outcome & Takeaways',
      interactiveTitle: 'Interactive Preview: Log Classification',
      nextCaseStudy: 'Next Case Study',
    },
    cv: {
      backHome: 'Back home',
      printBtn: 'Print / Save as PDF',
      subtitle: 'Web & Systems Developer (TypeScript · Vue · Rust)',
      profileTitle: 'Profile',
      profileText:
        'Software developer based in Wuppertal with production experience since 2018 (freelance, agency, and 4 years as a Solution Developer at Docunite GmbH), currently completing formal retraining as a Fachinformatiker für Anwendungsentwicklung. Strong focus on clean TypeScript/Vue 3 frontend architecture alongside native Linux desktop tools built with Rust & Tauri.',
      experienceTitle: 'Experience & Education',
      projectsTitle: 'Selected Engineering Work',
      skillsTitle: 'Technical Stack',
      certsTitle: 'Certifications & Languages',
      languagesLabel: 'Languages',
      languagesValue: 'German (Native), English (Fluent)',
      certLabel: 'Certification',
      certValue: 'SAP Foundation Level (2026)',
      locationLabel: 'Location',
      availabilityLabel: 'Availability',
      availabilityValue: 'Open for engineering roles / internships (Hybrid / Remote)',
    },
    palette: {
      placeholder: 'Search commands, projects, or pages…',
      empty: 'No matching commands found.',
      groupNavigate: 'Navigate',
      groupCaseStudies: 'Case Studies',
      groupActions: 'Actions & Preferences',
      actionHome: 'Go to Home',
      actionWork: 'Jump to Selected Work',
      actionAbout: 'Jump to About & Timeline',
      actionSkills: 'Jump to Toolkit',
      actionContact: 'Jump to Contact',
      actionCv: 'Open Interactive CV',
      actionCopyEmail: 'Copy email address to clipboard',
      actionGithub: 'Open GitHub Profile (Tzyber)',
      actionToggleTheme: 'Toggle theme (Deep Space / Blueprint Light)',
      actionToggleLocale: 'Switch language (DE / EN)',
      actionToggleStars: 'Toggle background starfield',
      hintMove: 'Navigate',
      hintSelect: 'Run',
      hintClose: 'Close',
    },
    notFound: {
      eyebrow: '404 · SIGNAL LOST',
      title: 'Page not found',
      subtitle: 'The requested URL does not exist or has moved.',
      pathLabel: 'Requested path',
      homeCta: 'Back home',
      projectsCta: 'Explore work',
      cvCta: 'Open CV',
    },
    footer: {
      note: 'Personal developer portfolio and application showcase.',
      email: 'Email',
      cv: 'CV',
      imprint: 'Impressum',
      privacy: 'Datenschutz',
    },
  },
}
