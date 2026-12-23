import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ButtonLink, Heading } from '../components/ui'
import { audiences, type AudienceId } from '../data/content'
import { useStored } from '../lib/store'

const isAudience = (s: string | null): s is AudienceId => audiences.some((a) => a.id === s)

export function Router() {
  const [params] = useSearchParams()
  const [stored, setStored] = useStored<string>('audience', '')
  const asked = params.get('for')
  useEffect(() => { if (isAudience(asked)) setStored(asked) }, [asked, setStored])
  const mine = isAudience(asked) ? asked : stored

  return (
    <section id="start" className="section wrap" aria-labelledby="start-h">
      <Heading id="start-h" lead="Four ways to work with InteractUp, and where each one begins.">Start with who you are.</Heading>
      <ul className="pillars block-gap">
        {audiences.map((a) => (
          <li key={a.id} data-on={a.id === mine || undefined}>
            <Glyph id={a.id} />
            <h3 className="t-card mt-5">{a.name}</h3>
            <p className="mt-3 text-ink">{a.line}</p>
            <p className="mt-3">{a.detail}</p>
            <ul className="pillar-links">
              {a.shortcuts.filter((s) => s.to !== a.primary.to).map((s) => <li key={s.label}><Link to={s.to} className="link t-control flex min-h-11 items-center">{s.label}</Link></li>)}
            </ul>
            <ButtonLink to={a.primary.to} variant="secondary" className="mt-5">{a.primary.label}</ButtonLink>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** One line drawing for each closed panel. */
function Glyph({ id }: { id: AudienceId }) {
  const d = {
    students: 'M4 10h34v24H20l-8 8v-8H4zM46 22h14v20h-6v8l-8-8H28',
    colleges: 'M4 24 32 8l28 16M10 28v22M24 28v22M40 28v22M54 28v22M4 56h56',
    brands: 'M10 8h44v50H10zM18 22l4 4 8-8M36 22h12M18 42l4 4 8-8M36 42h12',
    startups: 'M8 56V38h14v18M25 56V26h14v30M42 56V10h14v46M4 56h56',
  }[id]
  return <svg viewBox="0 0 64 64" className="size-12 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><path d={d} /></svg>
}
