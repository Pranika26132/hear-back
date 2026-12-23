import { describe, expect, it } from 'vitest'
import { jobs, student } from './data'
import { activity, fit, replyChance, replyTier, sortJobs } from './ranking'

const record = (applicants: number, replies: number, lastActiveDays = 1) => ({
  applicants,
  replies,
  lastActiveDays,
  typicalReplyDays: null,
})

describe('replyChance', () => {
  it('starts a brand-new employer at the average, not at zero', () => {
    expect(replyChance(record(0, 0))).toBeCloseTo(0.4)
  })

  it('does not let one lucky reply beat a long good record', () => {
    expect(replyChance(record(1, 1))).toBeLessThan(replyChance(record(100, 85)))
  })
})

describe('activity', () => {
  it('drops from full to half credit and stays there', () => {
    expect(activity(record(50, 25, 7))).toBe(1)
    expect(activity(record(50, 25, 60))).toBe(0.5)
    expect(activity(record(50, 25, 400))).toBe(0.5)
  })
})

describe('replyTier', () => {
  it('makes no claim about employers with under 10 applicants', () => {
    expect(replyTier(record(9, 0))).toBe('unknown')
    expect(replyTier(record(200, 10))).toBe('rarely')
  })
})

describe('sortJobs', () => {
  it('moves a responsive employer above a popular silent one', () => {
    const before = sortJobs(jobs, 'recommended', student).map((j) => j.id)
    const after = sortJobs(jobs, 'hearBack', student).map((j) => j.id)
    expect(before[0]).toBe('orbiq')
    expect(after[0]).toBe('brightfen')
    expect(after.indexOf('orbiq')).toBeGreaterThan(after.indexOf('brightfen'))
  })

  it('still counts fit, so replying alone is not enough', () => {
    const after = sortJobs(jobs, 'hearBack', student).map((j) => j.id)
    const dunmere = jobs.find((j) => j.id === 'dunmere')!
    const tessaly = jobs.find((j) => j.id === 'tessaly')!
    expect(replyChance(dunmere.hiring)).toBeGreaterThan(replyChance(tessaly.hiring))
    expect(fit(dunmere, student)).toBeLessThan(fit(tessaly, student))
    expect(after.indexOf('tessaly')).toBeLessThan(after.indexOf('dunmere'))
  })

  it('leaves the original list alone', () => {
    const ids = jobs.map((j) => j.id)
    sortJobs(jobs, 'hearBack', student)
    expect(jobs.map((j) => j.id)).toEqual(ids)
  })
})
