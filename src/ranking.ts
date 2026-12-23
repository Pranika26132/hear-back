import type { HiringRecord, Job, Student } from './data'

export type SortMode = 'recommended' | 'hearBack'
export type ReplyTier = 'usually' | 'sometimes' | 'rarely' | 'unknown'

// With few applicants, a raw reply rate is mostly luck. Every employer starts
// with 20 imaginary applicants at an average rate, and real ones take over.
const AVERAGE_REPLY_RATE = 0.4
const STARTING_WEIGHT = 20

/** Below this many applicants we say "not enough data" instead of a rate. */
export const MIN_APPLICANTS = 10

/** How well the job matches the student, 0 to 1. */
export function fit(job: Job, student: Student): number {
  const major = job.majors.includes(student.major) ? 1 : 0
  const role = student.roles.includes(job.role) ? 1 : 0
  const matched = job.skills.filter((s) => student.skills.includes(s)).length
  const skills = job.skills.length === 0 ? 1 : matched / job.skills.length
  return 0.4 * major + 0.3 * role + 0.3 * skills
}

/** Estimated chance of getting any answer, 0 to 1. */
export function replyChance({ applicants, replies }: HiringRecord): number {
  return (replies + AVERAGE_REPLY_RATE * STARTING_WEIGHT) / (applicants + STARTING_WEIGHT)
}

/** Full credit within a week, falling evenly to half credit at 60 days. */
export function activity({ lastActiveDays }: HiringRecord): number {
  if (lastActiveDays <= 7) return 1
  if (lastActiveDays >= 60) return 0.5
  return 1 - 0.5 * ((lastActiveDays - 7) / (60 - 7))
}

export function hearBackScore(job: Job, student: Student): number {
  return fit(job, student) * replyChance(job.hiring) * activity(job.hiring)
}

export function sortJobs(jobs: Job[], mode: SortMode, student: Student): Job[] {
  const value = (job: Job) => (mode === 'recommended' ? job.engagement : hearBackScore(job, student))
  return [...jobs].sort((a, b) => value(b) - value(a))
}

export function replyTier(record: HiringRecord): ReplyTier {
  if (record.applicants < MIN_APPLICANTS) return 'unknown'
  const chance = replyChance(record)
  if (chance >= 0.6) return 'usually'
  if (chance >= 0.3) return 'sometimes'
  return 'rarely'
}

/** "X in 10" for display, using what actually happened. */
export function repliesInTen({ applicants, replies }: HiringRecord): number {
  return Math.round((replies / applicants) * 10)
}
