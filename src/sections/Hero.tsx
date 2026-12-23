import { ChevronRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Poster } from '../components/Poster'
import { ButtonLink } from '../components/ui'
import { audiences, CHECKED, events, openNow, stats, week, type AudienceId } from '../data/content'
import { useActivity, useStored } from '../lib/store'
import { weekdayIST } from '../lib/util'

const pick = (id: string) => events.find((e) => e.id === id)!

export function Hero() {
  return (
    <section id="top" aria-labelledby="top-h">
      <div className="hero"><div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1 id="top-h" className="t-display display">You don't have to be great to start. <span className="mark">Start to be great.</span></h1>
            <div className="hero-text mt-6">
            <p className="t-lead max-w-[48ch]">InteractUp is a free community for people who want to get better at speaking up. Join debates, wellness circles and live projects, run by students across India.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/#start">Find your section</ButtonLink>
              <ButtonLink to="/speak" variant="secondary">Try 30s Speak Booth</ButtonLink>
            </div>
            </div>
          </div>
          <Board />
        </div>
      </div></div>
      <div className="wrap pb-8">

        <dl className="hero-stats grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse py-4 ${i % 2 ? 'border-l border-rule pl-4' : 'pr-4'} ${i > 1 ? 'max-lg:border-t max-lg:border-rule' : ''} ${i ? 'lg:border-l lg:border-rule lg:pl-6' : ''}`}>
              <dt className="t-control text-mute">{s.label}</dt>
              <dd className="t-num">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="t-label mt-2 max-w-none font-medium text-mute">Totals as stated by InteractUp, December 2026. Joining and core sessions are free. Immersion and one branding group are paid.</p>

        <Pulse />
      </div>
    </section>
  )
}

const affiliations: { id: AudienceId; label: string }[] = [
  { id: 'students', label: 'Students' }, { id: 'colleges', label: 'Universities' },
  { id: 'brands', label: 'Corporate Partners' }, { id: 'startups', label: 'Founders' },
]

/** Showcase poster beside a quick portal into each partner route. */
function Board() {
  const [, setWho] = useStored<string>('audience', '')
  return (
    <div className="hero-board">
      <Link to="/archive?type=debates" className="poster-mount block border border-rule bg-card p-2" aria-label="See debate posters">
        <Poster e={pick('intense-battle')} eager className="w-full" />
      </Link>
      <nav aria-labelledby="aff-h" className="portal surface">
        <h2 id="aff-h" className="t-card">Select Your Affiliation</h2>
        <ul className="mt-3">
          {affiliations.map((x) => {
            const a = audiences.find((y) => y.id === x.id)!
            return (
              <li key={x.id}>
                <Link to={a.primary.to} onClick={() => setWho(x.id)} className="portal-link">
                  <span><span className="t-control block">{x.label}</span><span className="t-label block font-medium text-mute">{a.primary.label}</span></span>
                  <ChevronRight size={20} aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

/** What is on, by day, plus what this visitor has just done. Nothing here is invented activity. */
function Pulse() {
  const today = weekdayIST()
  const activity = useActivity()
  const next = [...week.keys()].map((i) => (today + i) % 7).find((d) => week[d].what)!
  const line = week[today].what ? `Today: ${week[today].what!.toLowerCase()}.` : `Nothing fixed today. Next up: ${week[next].what!.toLowerCase()} on ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][next]}.`
  return (
    <section aria-labelledby="pulse-h" className="mt-12 lg:mt-16">
      <div className="grid12">
        <div className="c5">
          <h2 id="pulse-h" className="t-card">Community pulse</h2>
          <p className="mt-2">{line}</p>
          <ol className="mt-4 grid grid-cols-7 gap-1" aria-label="The usual week">
            {week.map((d, i) => (
              <li key={d.day} aria-current={i === today ? 'date' : undefined} className={`flex flex-col items-center rounded-card border pt-2 pb-3 ${i === today ? 'border-line bg-solid text-on-solid' : 'border-rule'}`}>
                <span className="t-label">{d.day}</span>
                <svg viewBox="0 0 24 40" className="mt-2 h-10 w-6" aria-hidden="true">
                  {d.what
                    ? <path d="M4 14v12M12 4v32M20 10v20" stroke={i === today ? 'var(--color-solid-accent)' : 'var(--color-ink)'} strokeWidth="4" />
                    : <path d="M4 18v4M12 18v4M20 18v4" stroke="var(--color-field)" strokeWidth="4" />}
                </svg>
                <span className="sr-only">{d.what ?? 'Nothing fixed'}</span>
              </li>
            ))}
          </ol>
          <p className="t-label mt-2 font-medium text-mute">Monday and Wednesday: fluency batches. Weekends: debates.</p>
        </div>
        <div className="c4">
          <h3 className="t-card">Open for entries</h3>
          <ul className="mt-3 border-t border-rule">
            {openNow.map((o) => (
              <li key={o.name} className="border-b border-rule">
                <a href={o.href} target="_blank" rel="noreferrer" className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 py-2">
                  <span className="t-control text-link underline-offset-4 group-hover:underline">{o.name}<span className="sr-only"> (opens Unstop in a new tab)</span></span>
                  <span className="t-label font-medium text-mute">{o.note}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="t-label mt-2 font-medium text-mute">Listed as open on {CHECKED}.</p>
        </div>
        <div className="c3" aria-live="polite">
          <h3 className="t-card">Your activity</h3>
          {activity.length ? (
            <ul className="mt-3 grid gap-3">
              {activity.slice(0, 3).map((a) => <li key={a.at} className="t-control flex gap-2 font-medium"><Clock3 size={20} aria-hidden="true" className="shrink-0" />{a.text}</li>)}
            </ul>
          ) : <p className="mt-2 text-mute">Try the booth or mark an event as going, and it shows up here. Only you can see it.</p>}
        </div>
      </div>
    </section>
  )
}
