import { useState } from 'react'
import { student, type HiringRecord, type Job } from './data'
import { activity, fit, hearBackScore, MIN_APPLICANTS, repliesInTen, replyChance } from './ranking'
import { Logo } from './JobCard'

const percent = (value: number) => `${Math.round(value * 100)}%`
const daysAgo = (days: number) => (days === 1 ? 'Yesterday' : `${days} days ago`)

function HearBack({ record }: { record: HiringRecord }) {
  const enough = record.applicants >= MIN_APPLICANTS
  const inTen = enough ? repliesInTen(record) : 0

  return (
    <section className="hear-back" aria-labelledby="hear-back-title">
      <h3 id="hear-back-title">Will you hear back?</h3>

      {enough ? (
        <>
          <p className="headline">
            {inTen === 0 ? 'Fewer than 1' : inTen} in 10 applicants got an answer
          </p>
          <div className="dots" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <span key={i} className={i < inTen ? 'on' : ''} />
            ))}
          </div>
        </>
      ) : (
        <p className="headline">Too new to say</p>
      )}

      <dl>
        <div>
          <dt>Usual wait</dt>
          <dd>{record.typicalReplyDays === null ? 'Not known yet' : `${record.typicalReplyDays} days`}</dd>
        </div>
        <div>
          <dt>Last active on this job</dt>
          <dd>{daysAgo(record.lastActiveDays)}</dd>
        </div>
      </dl>

      <p className="fine">
        {enough
          ? `Based on ${record.applicants.toLocaleString('en-US')} applications in the past year. A “no” counts as an answer. This isn’t your chance of getting the job.`
          : `Only ${record.applicants} people have applied, so we rank this employer near average until there’s more to go on.`}
      </p>
    </section>
  )
}

function Factor({ label, value, note }: { label: string; value: number; note: string }) {
  return (
    <div className="factor">
      <div className="factor-head">
        <span>{label}</span>
        <strong>{percent(value)}</strong>
      </div>
      <div className="track" aria-hidden="true">
        <span style={{ width: percent(value) }} />
      </div>
      <small>{note}</small>
    </div>
  )
}

interface Props {
  job: Job
  saved: boolean
  onToggleSaved: () => void
  onBack: () => void
}

export function JobDetail({ job, saved, onToggleSaved, onBack }: Props) {
  const [tried, setTried] = useState(false)
  const matched = job.skills.filter((s) => student.skills.includes(s))

  return (
    <article className="detail" aria-label={`${job.title} at ${job.company}`}>
      <button className="back" onClick={onBack}>
        Back to jobs
      </button>

      <header>
        <Logo job={job} />
        <div>
          <span className="company">{job.company}</span>
          <h2>{job.title}</h2>
          <p className="meta">
            {job.pay} · {job.location} · Internship
          </p>
        </div>
      </header>

      <div className="actions">
        <button className="primary" onClick={() => setTried(true)}>
          Apply
        </button>
        <button className="secondary" aria-pressed={saved} onClick={onToggleSaved}>
          {saved ? 'Saved' : 'Save'}
        </button>
        <span className="fine" role="status">
          {tried && 'This is a prototype, so nothing was sent.'}
        </span>
      </div>

      <HearBack record={job.hiring} />

      <details className="why">
        <summary>How “Likely to hear back” scores this job</summary>
        <Factor
          label="Your fit"
          value={fit(job, student)}
          note={`Your major, your role interests, and ${matched.length} of ${job.skills.length} skills.`}
        />
        <Factor
          label="Chance of an answer"
          value={replyChance(job.hiring)}
          note="Past replies, pulled toward average when few people have applied."
        />
        <Factor
          label="Recent activity"
          value={activity(job.hiring)}
          note="Full marks within a week of activity, falling to half at 60 days."
        />
        <p className="total">
          Multiplied together: <strong>{percent(hearBackScore(job, student))}</strong>
        </p>
        <p className="fine">This score only sets the order of the list. It isn’t a prediction about you.</p>
      </details>

      <section>
        <h3>About the job</h3>
        <p>{job.about}</p>
        <ul>
          {job.duties.map((duty) => (
            <li key={duty}>{duty}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Skills</h3>
        <p>{job.skills.join(', ')}</p>
      </section>
    </article>
  )
}
