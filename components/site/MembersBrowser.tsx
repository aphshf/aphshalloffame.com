'use client'
import Link from 'next/link'
import { useMemo, useState } from 'react'

export type CardMember = { name: string; slug: string; inductedYear: string; photo: string }

export default function MembersBrowser({ members }: { members: CardMember[] }) {
  const years = useMemo(
    () => Array.from(new Set(members.map((m) => m.inductedYear).filter(Boolean))).sort(),
    [members],
  )
  const [year, setYear] = useState('all')
  const [q, setQ] = useState('')
  const [grid, setGrid] = useState(true)

  const visible = members.filter(
    (m) =>
      (year === 'all' || m.inductedYear === year) &&
      (!q || m.name.toLowerCase().includes(q.trim().toLowerCase())),
  )

  return (
    <>
      <div className="controls-row">
        <div className="search-wrap">
          <span className="search-icon">&#128269;</span>
          <input
            type="text"
            placeholder="Search inductees…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search inductees"
          />
        </div>
        <div className="filter-bar" style={{ marginBottom: 0, flex: 1 }}>
          <button className={`filter-btn ${year === 'all' ? 'active' : ''}`} onClick={() => setYear('all')}>
            All Years
          </button>
          {years.map((y) => (
            <button key={y} className={`filter-btn ${year === y ? 'active' : ''}`} onClick={() => setYear(y)}>
              {y}
            </button>
          ))}
        </div>
        <div className="view-toggle">
          <button className={`view-btn ${grid ? 'active' : ''}`} title="Grid" onClick={() => setGrid(true)}>
            &#9632;&#9632;
          </button>
          <button className={`view-btn ${!grid ? 'active' : ''}`} title="List" onClick={() => setGrid(false)}>
            &#9776;
          </button>
        </div>
      </div>

      {grid ? (
        <div className="members-grid">
          {visible.map((m) => (
            <MemberCard key={m.slug} m={m} />
          ))}
          {!visible.length && (
            <div className="no-results" style={{ display: 'block' }}>
              No inductees match your search.
            </div>
          )}
        </div>
      ) : (
        <ListView members={visible} grouped={year === 'all' && !q} years={years} />
      )}
    </>
  )
}

function MemberCard({ m }: { m: CardMember }) {
  const [broken, setBroken] = useState(false)
  return (
    <div className="member-card">
      <Link className="member-cover" href={`/inductee/${m.slug}`}>
        <div className={`member-photo-wrap ${broken ? 'no-photo' : ''}`}>
          {!broken && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="member-photo" src={m.photo} alt={m.name} loading="lazy" onError={() => setBroken(true)} />
          )}
        </div>
        <span className="member-year">{m.inductedYear}</span>
        <span className="member-name" style={{ display: 'block' }}>{m.name}</span>
      </Link>
      <Link className="member-bio-link" href={`/inductee/${m.slug}`}>
        View Bio →
      </Link>
    </div>
  )
}

function Row({ m, showYear }: { m: CardMember; showYear: boolean }) {
  return (
    <Link className="list-row" href={`/inductee/${m.slug}`}>
      <span className="list-row-name">{m.name}</span>
      {showYear && <span className="list-row-year">{m.inductedYear}</span>}
    </Link>
  )
}

function ListView({ members, grouped, years }: { members: CardMember[]; grouped: boolean; years: string[] }) {
  if (!members.length)
    return <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', padding: '2rem 0' }}>No inductees match your search.</p>
  if (!grouped)
    return (
      <div className="list-grid">
        {members.map((m) => (
          <Row key={m.slug} m={m} showYear />
        ))}
      </div>
    )
  return (
    <div className="members-list active">
      {years.map((y) => {
        const grp = members.filter((m) => m.inductedYear === y)
        if (!grp.length) return null
        return (
          <div className="year-group" key={y}>
            <h3 className="year-heading">
              <span className="year-heading-num">{y}</span>&nbsp;Class
              <span className="year-heading-count">{grp.length} inductees</span>
            </h3>
            <div className="list-grid">
              {grp.map((m) => (
                <Row key={m.slug} m={m} showYear={false} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
