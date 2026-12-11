import { describe, expect, it } from 'vitest'
import { UI_COPY } from '@/data/i18n'
import {
  ALL_PROJECTS,
  CRASHMON_SCENARIOS,
  FEATURED_PROJECTS,
  SKILL_GROUPS,
  TIMELINE_EVENTS,
} from '@/data/portfolio'

function collectLeafStrings (value: unknown, prefix = ''): Array<{ path: string; text: string }> {
  if (typeof value === 'string') {
    return [{ path: prefix, text: value }]
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry, index) => collectLeafStrings(entry, `${prefix}[${index}]`))
  }
  if (value !== null && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, entry]) =>
      collectLeafStrings(entry, prefix ? `${prefix}.${key}` : key)
    )
  }
  return []
}

describe('portfolio data invariants', () => {
  it('provides complete case studies for all featured projects', () => {
    expect(FEATURED_PROJECTS.length).toBeGreaterThan(0)
    for (const project of FEATURED_PROJECTS) {
      expect(project.featured).toBe(true)
      expect(project.caseStudy).toBeDefined()
      expect(project.caseStudy?.problem.de.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.problem.en.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.architectureSummary.de.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.architectureSummary.en.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.outcome.de.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.outcome.en.trim().length).toBeGreaterThan(0)
      expect(project.caseStudy?.architectureNodes.length).toBeGreaterThan(0)
      expect(project.caseStudy?.decisions.length).toBeGreaterThan(0)
    }
  })

  it('references only valid project slugs in skill groups', () => {
    const validSlugs = new Set(ALL_PROJECTS.map(project => project.slug))
    for (const group of SKILL_GROUPS) {
      for (const item of group.items) {
        for (const slug of item.projectSlugs) {
          expect(validSlugs.has(slug)).toBe(true)
        }
      }
    }
  })

  it('provides unique project metadata, valid external links, and complete Crashmon scenarios', () => {
    const slugs = new Set<string>()
    for (const project of ALL_PROJECTS) {
      expect(project.slug.trim().length).toBeGreaterThan(0)
      expect(slugs.has(project.slug)).toBe(false)
      slugs.add(project.slug)

      expect(project.title.trim().length).toBeGreaterThan(0)
      expect(project.summary.de.trim().length).toBeGreaterThan(0)
      expect(project.summary.en.trim().length).toBeGreaterThan(0)
      expect(project.links.length).toBeGreaterThan(0)
      for (const link of project.links) {
        expect(link.url).toMatch(/^https:\/\//)
      }
    }

    expect(CRASHMON_SCENARIOS.length).toBeGreaterThan(0)
    for (const scenario of CRASHMON_SCENARIOS) {
      expect(scenario.id.trim().length).toBeGreaterThan(0)
      expect(scenario.rawJournalLines.length).toBeGreaterThan(0)
      expect(scenario.label.de.trim().length).toBeGreaterThan(0)
      expect(scenario.label.en.trim().length).toBeGreaterThan(0)
      expect(scenario.summary.de.trim().length).toBeGreaterThan(0)
      expect(scenario.summary.en.trim().length).toBeGreaterThan(0)
      expect(scenario.rootCause.de.trim().length).toBeGreaterThan(0)
      expect(scenario.rootCause.en.trim().length).toBeGreaterThan(0)
      expect(scenario.recommendation.de.trim().length).toBeGreaterThan(0)
      expect(scenario.recommendation.en.trim().length).toBeGreaterThan(0)
    }
  })

  it('maintains well-formed timeline entries without title/role duplication', () => {
    expect(TIMELINE_EVENTS.length).toBeGreaterThan(0)
    const activeEntries = TIMELINE_EVENTS.filter(event => event.now)
    expect(activeEntries.length).toBe(1)

    for (const event of TIMELINE_EVENTS) {
      expect(event.title.trim().length).toBeGreaterThan(0)
      expect(event.role.de.trim().length).toBeGreaterThan(0)
      expect(event.role.en.trim().length).toBeGreaterThan(0)
      expect(event.description.de.trim().length).toBeGreaterThan(0)
      expect(event.description.en.trim().length).toBeGreaterThan(0)
      expect(event.date.trim().length).toBeGreaterThan(0)
      expect(event.date.trim()).not.toMatch(/^[-—]/)
      expect(event.title.toLowerCase()).not.toBe(event.role.de.toLowerCase())
      expect(event.title.toLowerCase()).not.toBe(event.role.en.toLowerCase())
    }
  })

  it('keeps DE and EN UI_COPY symmetric without empty strings or raw backticks', () => {
    const deLeaves = collectLeafStrings(UI_COPY.de)
    const enLeaves = collectLeafStrings(UI_COPY.en)

    expect(deLeaves.map(entry => entry.path)).toEqual(enLeaves.map(entry => entry.path))
    for (const entry of [...deLeaves, ...enLeaves]) {
      expect(entry.text.trim().length, `Empty i18n copy at ${entry.path}`).toBeGreaterThan(0)
      expect(entry.text, `Raw backtick in i18n copy at ${entry.path}`).not.toContain('`')
    }

    const projectLeaves = collectLeafStrings(ALL_PROJECTS, 'ALL_PROJECTS')
    const scenarioLeaves = collectLeafStrings(CRASHMON_SCENARIOS, 'CRASHMON_SCENARIOS')
    for (const entry of [...projectLeaves, ...scenarioLeaves]) {
      expect(entry.text, `Raw backtick in portfolio data at ${entry.path}`).not.toContain('`')
    }
  })
})
