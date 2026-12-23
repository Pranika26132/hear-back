import type { CSSProperties } from 'react'
import type { HiringRecord, Job } from './data'
import { replyTier } from './ranking'

const TIER_LABEL = {
  usually: 'Usually replies',
  sometimes: 'Sometimes replies',
  rarely: 'Rarely replies',
  unknown: 'Not enough data yet',
}

export function ReplyBadge({ record }: { record: HiringRecord }) {
  const tier = replyTier(record)
  return (
    <span className={`badge ${tier}`}>
      {TIER_LABEL[tier]}
      {tier !== 'unknown' && record.typicalReplyDays !== null && `, about ${record.typicalReplyDays} days`}
    </span>
  )
}

export function Logo({ job }: { job: Job }) {
  return (
    <span className="logo" style={{ background: job.color }} aria-hidden="true">
      {job.company[0]}
    </span>
  )
}

interface Props {
  job: Job
  selected: boolean
  saved: boolean
  /** Places moved compared with the recommended order. Positive is up. */
  moved: number
  onSelect: () => void
}

export function JobCard({ job, selected, saved, moved, onSelect }: Props) {
  return (
    <li style={{ viewTransitionName: `job-${job.id}` } as CSSProperties}>
      <button className="card" aria-current={selected ? 'true' : undefined} onClick={onSelect}>
        <Logo job={job} />
        <span className="card-body">
          <span className="company">{job.company}</span>
          <span className="title">{job.title}</span>
          <span className="meta">
            {job.pay} · {job.location}
            {saved && ' · Saved'}
          </span>
          <span className="card-foot">
            <ReplyBadge record={job.hiring} />
            {moved !== 0 && (
              <span className="moved">
                {moved > 0 ? 'Up' : 'Down'} {Math.abs(moved)}
              </span>
            )}
          </span>
        </span>
      </button>
    </li>
  )
}
