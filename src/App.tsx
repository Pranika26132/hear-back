import { useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { jobs, student, type Job } from './data'
import { replyTier, sortJobs, type SortMode } from './ranking'
import { JobCard } from './JobCard'
import { JobDetail } from './JobDetail'

const NAV = ['Home', 'Jobs', 'Events', 'Employers', 'Inbox']

/** Animates the list where the browser supports it, and just updates elsewhere. */
function withTransition(update: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !document.startViewTransition) return update()
  document.startViewTransition(() => flushSync(update))
}

export function App() {
  const [mode, setMode] = useState<SortMode>('recommended')
  const [query, setQuery] = useState('')
  const [remoteOnly, setRemoteOnly] = useState(false)
  const [hideRarely, setHideRarely] = useState(false)
  const [selectedId, setSelectedId] = useState('orbiq')
  const [detailOpen, setDetailOpen] = useState(false) // only matters on phones
  const [saved, setSaved] = useState<Set<string>>(new Set())

  const recommendedRank = useMemo(() => {
    const order = sortJobs(jobs, 'recommended', student)
    return new Map(order.map((job, i) => [job.id, i]))
  }, [])

  const fullOrder = useMemo(() => sortJobs(jobs, mode, student), [mode])

  const visible = fullOrder.filter((job) => {
    const text = `${job.title} ${job.company} ${job.location} ${job.skills.join(' ')}`.toLowerCase()
    return (
      text.includes(query.trim().toLowerCase()) &&
      (!remoteOnly || job.remote) &&
      (!hideRarely || replyTier(job.hiring) !== 'rarely')
    )
  })

  const selected = visible.find((job) => job.id === selectedId) ?? visible[0]

  function changeMode(next: SortMode) {
    if (next === mode) return
    withTransition(() => {
      setMode(next)
      setSelectedId(sortJobs(jobs, next, student)[0].id)
    })
  }

  function movement(job: Job) {
    if (mode === 'recommended') return 0
    return recommendedRank.get(job.id)! - fullOrder.indexOf(job)
  }

  function toggleSaved(id: string) {
    setSaved((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }

  return (
    <div className="app">
      <p className="banner">Student concept, not an official Handshake page. All people, employers and numbers are made up.</p>

      <div className="shell">
        <nav className="sidebar" aria-label="Main (for context, links are inactive)">
          <span className="wordmark">Handshake concept</span>
          <ul>
            {NAV.map((item) => (
              <li key={item} className={item === 'Jobs' ? 'current' : ''} aria-current={item === 'Jobs' ? 'page' : undefined}>
                {item}
              </li>
            ))}
          </ul>
          <div className="me">
            <span className="avatar">{student.initials}</span>
            <span>
              {student.name}
              <small>{student.major}</small>
            </span>
          </div>
        </nav>

        <main className={detailOpen ? 'detail-open' : ''}>
          <header className="toolbar">
            <h1>Jobs</h1>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by role, employer or skill"
              aria-label="Search jobs"
            />
            <div className="filters">
              <button className="chip" aria-pressed={remoteOnly} onClick={() => setRemoteOnly(!remoteOnly)}>
                Remote
              </button>
              <button className="chip" aria-pressed={hideRarely} onClick={() => setHideRarely(!hideRarely)}>
                Hide employers who rarely reply
              </button>
            </div>
          </header>

          <div className="columns">
            <section className="list" aria-label="Job results">
              <div className="sort" role="group" aria-label="Sort jobs by">
                <button aria-pressed={mode === 'recommended'} onClick={() => changeMode('recommended')}>
                  Recommended
                </button>
                <button aria-pressed={mode === 'hearBack'} onClick={() => changeMode('hearBack')}>
                  Likely to hear back
                </button>
              </div>
              <p className="sort-note">
                {mode === 'recommended'
                  ? 'Ordered by what you’re likely to click.'
                  : 'Ordered by your fit and how often the employer answers.'}
              </p>

              {visible.length === 0 ? (
                <p className="empty">No jobs match. Try clearing the search or a filter.</p>
              ) : (
                <ol>
                  {visible.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      selected={job === selected}
                      saved={saved.has(job.id)}
                      moved={movement(job)}
                      onSelect={() => {
                        setSelectedId(job.id)
                        setDetailOpen(true)
                      }}
                    />
                  ))}
                </ol>
              )}
            </section>

            {selected && (
              <JobDetail
                key={selected.id}
                job={selected}
                saved={saved.has(selected.id)}
                onToggleSaved={() => toggleSaved(selected.id)}
                onBack={() => setDetailOpen(false)}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
