export type Locale = 'de' | 'en'

export interface LocalizedString {
  de: string
  en: string
}

export interface ProjectLink {
  text: LocalizedString
  url: string
}

export interface ArchitectureNode {
  id: string
  label: string
  sublabel: string
  accent?: 'signal' | 'teal' | 'aurora'
}

export interface EngineeringDecision {
  title: LocalizedString
  detail: LocalizedString
}

export interface ProjectCaseStudy {
  tagline: LocalizedString
  role: LocalizedString
  platform: string
  problem: LocalizedString
  architectureSummary: LocalizedString
  architectureNodes: ArchitectureNode[]
  decisions: EngineeringDecision[]
  outcome: LocalizedString
}

export interface Project {
  slug: string
  num: string
  year: string
  title: string
  category: 'systems' | 'web'
  featured: boolean
  image: string
  summary: LocalizedString
  tags: string[]
  metrics?: LocalizedString[]
  links: ProjectLink[]
  caseStudy?: ProjectCaseStudy
}

export type SkillIconKey =
  | 'vue'
  | 'ts'
  | 'rust'
  | 'tauri'
  | 'pinia'
  | 'vitest'
  | 'node'
  | 'css'
  | 'linux'
  | 'git'
  | 'sap'
  | 'ai'

export interface SkillItem {
  id: string
  name: string
  filterTag: string
  iconKey: SkillIconKey
  detail: LocalizedString
  projectSlugs: string[]
}

export interface SkillGroup {
  id: string
  title: LocalizedString
  eyebrow: string
  items: SkillItem[]
}

export interface TimelineEvent {
  title: string
  role: LocalizedString
  description: LocalizedString
  date: string
  now: boolean
}

export interface CrashScenario {
  id: string
  label: LocalizedString
  unit: string
  severity: 'critical' | 'warning'
  signal: string
  rawJournalLines: string[]
  component: string
  summary: LocalizedString
  rootCause: LocalizedString
  recommendation: LocalizedString
}
