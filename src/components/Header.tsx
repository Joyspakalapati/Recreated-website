import { ChevronDown, Menu, Mic } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { audiences, type AudienceId } from '../data/content'
import { EMPTY, useStored } from '../lib/store'
import { Modal } from './ui'

const groups = [
  { name: 'Community', links: [
    { to: '/community', label: 'Feed and circles', note: 'What is on, and which group fits' },
    { to: '/archive', label: 'Events and talks', note: 'Posters, clips and announcements' },
    { to: '/people', label: 'Committee and fund', note: 'Who runs InteractUp' } ] },
  { name: 'Practice', links: [
    { to: '/speak', label: '30-second Speak Booth', note: 'One topic, no audience' },
    { to: '/community#matcher', label: 'Circle Matcher', note: 'Three questions' },
    { to: '/streak', label: 'Streak Arena', note: 'Lose a round, keep your rank' } ] },
  { name: 'Campuses', links: [
    { to: '/chapters', label: 'Campus chapters', note: 'Find one or start one' },
    { to: '/immersion', label: 'New Delhi Immersion', note: '2 to 7 days, from ₹3,000 a day' } ] },
  { name: 'Partners', links: [
    { to: '/brands', label: 'Audits and research', note: 'Student teams in the field' },
    { to: '/brands#brand-kit', label: 'Brand kit', note: 'Colours, one click to copy' },
    { to: '/launchpad', label: 'Startup Launchpad', note: 'Pitch in three steps' } ] },
]

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-head text-[1.375rem] leading-none max-[359px]:text-[1rem] font-extrabold text-ink">
      <svg viewBox="0 0 32 32" className="size-8 shrink-0 max-[359px]:hidden" aria-hidden="true">
        <path d="M2 3h28v20H15l-8 7v-7H2z" fill="currentColor" />
        <path d="M9 11v4M14 8v10M19 10v6M24 12v2" stroke="var(--color-mark)" strokeWidth="3" strokeLinecap="square" />
      </svg>
      InteractUp
    </span>
  )
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null)
  const [hub, setHub] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const { pathname, hash } = useLocation()

  useEffect(() => { setOpen(null); setHub(false) }, [pathname, hash])
  useEffect(() => {
    if (!open) return
    const away = (e: Event) => { if (!nav.current?.contains(e.target as Node)) setOpen(null) }
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      nav.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      setOpen(null)
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <header className="site-header sticky z-40 border-b border-line bg-card">
      <p className="utility"><span className="wrap">6,000+ Members · 45+ Campuses · 100% Free Core</span></p>
      <div className="wrap flex h-[72px] items-center gap-2 sm:gap-4">
        <Link to="/" aria-label="InteractUp home" className="flex min-h-11 items-center"><Logo /></Link>
        <nav ref={nav} aria-label="Main" className="site-nav hidden xl:ml-4 lg:flex">
          {groups.map((g) => {
            const current = g.links.some((l) => l.to.split('#')[0] === pathname)
            return (
              <div key={g.name} className="relative">
                <button
                  type="button"
                  aria-expanded={open === g.name}
                  aria-controls={`menu-${g.name}`}
                  onClick={() => setOpen(open === g.name ? null : g.name)}
                  className={`t-control flex h-[72px] items-center gap-1 px-2 text-ink xl:px-3 underline-offset-8 hover:text-link ${current ? 'underline decoration-2' : ''}`}
                >
                  {g.name}
                  <ChevronDown size={18} aria-hidden="true" className={open === g.name ? 'rotate-180' : ''} />
                </button>
                <ul id={`menu-${g.name}`} hidden={open !== g.name} className="surface absolute top-[calc(100%+4px)] left-0 w-[320px] rounded-modal border border-line p-2 shadow-float">
                  {g.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} onClick={() => setOpen(null)} className="group block rounded-card p-3 hover:bg-canvas">
                        <span className="t-control block text-ink group-hover:text-link">{l.label}</span>
                        <span className="t-label block font-medium text-mute">{l.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link to="/speak" className="btn btn-primary !min-h-11 !px-3 max-[359px]:!px-2 sm:!px-4">
            <Mic size={20} aria-hidden="true" className="max-[400px]:hidden" />
            <span className="whitespace-nowrap max-[359px]:text-[0.875rem]">Try the booth</span>
          </Link>
          <button type="button" onClick={() => setHub(true)} aria-haspopup="dialog" className="btn btn-secondary !min-h-11 !px-3 max-[359px]:!px-2 sm:!px-4">
            <Menu size={20} aria-hidden="true" />
            <span className="max-sm:sr-only">Explore hub</span>
          </button>
        </div>
      </div>
      <ExploreHub open={hub} onClose={() => setHub(false)} />
    </header>
  )
}

function ExploreHub({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [who, setWho] = useStored<string>('audience', '')
  const [saved] = useStored<string[]>('saved', EMPTY)
  const [rsvp] = useStored<string[]>('rsvp', EMPTY)
  const [done] = useStored<string[]>('challenges', EMPTY)
  const audience = audiences.find((a) => a.id === who)
  return (
    <Modal side open={open} onClose={onClose} label="Explore hub" closeLabel="Close Explore hub">
      <h2 className="t-title pr-12">Explore hub</h2>
      <section className="mt-6" aria-labelledby="hub-who">
        <h3 id="hub-who" className="t-card">{audience ? 'Your shortcuts' : 'Who are you here as?'}</h3>
        {audience ? (
          <>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {audience.shortcuts.map((s) => (
                <li key={s.label}><Link to={s.to} onClick={onClose} className="t-control flex min-h-12 items-center text-link hover:underline">{s.label}</Link></li>
              ))}
            </ul>
            <p className="t-label mt-3 flex flex-wrap items-center gap-x-3 text-mute">
              For {audience.name.toLowerCase()}
              <button type="button" onClick={() => setWho('')} className="link min-h-11">Change</button>
            </p>
          </>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {audiences.map((a) => (
              <button key={a.id} type="button" className="pill" onClick={() => setWho(a.id satisfies AudienceId)}>{a.name}</button>
            ))}
          </div>
        )}
      </section>
      <nav aria-label="All sections" className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {groups.map((g) => (
          <section key={g.name} aria-label={g.name}>
            <h3 className="t-card border-b border-line pb-2">{g.name}</h3>
            <ul>
              {g.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} onClick={onClose} className="group block py-2">
                    <span className="t-control block text-ink group-hover:text-link">{l.label}</span>
                    <span className="t-label block font-medium text-mute">{l.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
      <section className="mt-8 border-t border-line pt-4" aria-labelledby="hub-mine">
        <h3 id="hub-mine" className="t-card">Kept on this device</h3>
        <dl className="t-control mt-3 grid grid-cols-3 gap-4">
          {[['Saved', saved.length], ['Going', rsvp.length], ['Challenges', done.length]].map(([k, v]) => (
            <div key={k} className="flex flex-col-reverse"><dt className="text-mute">{k}</dt><dd className="t-num">{v}</dd></div>
          ))}
        </dl>
      </section>
    </Modal>
  )
}
