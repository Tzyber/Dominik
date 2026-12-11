import { describe, expect, it } from 'vitest'
import { UI_COPY } from '@/data/i18n'
import {
  ALL_PROJECTS,
  FEATURED_PROJECTS,
  SKILL_GROUPS,
  TIMELINE_EVENTS,
} from '@/data/portfolio'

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

  it('avoids overstated claims and ambiguous timeline dates', () => {
    const copyJson = JSON.stringify(UI_COPY)
    expect(copyJson).not.toContain('8+')

    const projectsJson = JSON.stringify(ALL_PROJECTS).toLowerCase()
    expect(projectsJson).not.toContain('vollständig getestet')
    expect(projectsJson).not.toContain('fully tested')

    expect(TIMELINE_EVENTS[0].date).toBe('2018')
    for (const event of TIMELINE_EVENTS) {
      expect(event.date).not.toBe('— 2018')
    }
  })
})
