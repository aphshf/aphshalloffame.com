import { Metadata } from 'next'
import Link from 'next/link'
import { getEvents, getInductees, photoFor, REVALIDATE_SECONDS } from 'lib/sanity'
import MembersBrowser from 'components/site/MembersBrowser'
import { getPageSEO } from 'utils/helpers'

export const revalidate = REVALIDATE_SECONDS

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSEO('/')
  return { title: page?.title, description: page?.description }
}

export default async function Home() {
  const [inductees, events] = await Promise.all([getInductees(), getEvents()])
  const ceremonies = new Set(inductees.map((m) => m.inductedYear).filter(Boolean)).size
  const yearsOfHonor = new Date().getFullYear() - 2003
  const roundedCount = Math.floor(inductees.length / 10) * 10
  const cards = inductees.map((m) => ({
    name: m.name,
    slug: m.slug,
    inductedYear: m.inductedYear,
    photo: photoFor(m.slug, m.photoUrl, 500),
  }))

  return (
    <>
      <section className="hero site-section" id="top">
        <div className="hero-photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/homepage-banner.webp" alt="Asbury Park High School building" className="hero-photo" />
          <div className="hero-photo-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-eyebrow">Est. 2003 &nbsp;·&nbsp; Asbury Park, New Jersey</div>
          <h1>
            Asbury Park
            <br />
            <em>Hall of Fame</em>
          </h1>
          <p className="hero-subtitle">Distinguished Alumni Recognition</p>
          <p className="hero-desc">
            Honoring the graduates of Asbury Park High School who have distinguished themselves through exceptional
            achievement, public service, and lasting contributions to society.
          </p>
          <div className="hero-ctas">
            <a href="#members" className="btn-gold">View Inductees</a>
            <Link href="/bio-nomination" className="btn-outline">Nominate a Graduate</Link>
          </div>
          <div className="hero-stats">
            <div>
              <span className="hero-stat-num">{roundedCount}+</span>
              <span className="hero-stat-label">Inductees</span>
            </div>
            <div>
              <span className="hero-stat-num">{ceremonies}</span>
              <span className="hero-stat-label">Ceremonies</span>
            </div>
            <div>
              <span className="hero-stat-num">{yearsOfHonor}</span>
              <span className="hero-stat-label">Years of Honor</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section site-section" id="about">
        <div className="section-inner">
          <div className="mission-grid">
            <div className="mission-text">
              <span className="section-label">Our Purpose</span>
              <h2 className="section-title">Celebrating Excellence from Asbury Park</h2>
              <div className="divider" />
              <p>
                Asbury Park High School has a rich history of graduating students who have played a meaningful role
                in our society. The Distinguished Hall of Fame seeks to recognize the accomplishments of these
                remarkable graduates across every field of endeavor.
              </p>
              <ul className="criteria-list">
                <li>Distinguished achievement in a chosen field or endeavor</li>
                <li>Demonstrated role model for current high school students</li>
                <li>Significant public service and contributions to society</li>
                <li>Graduate of Asbury Park High School</li>
              </ul>
              <p style={{ marginTop: '1.5rem' }}>
                <Link href="/history" className="member-bio-link">Our History →</Link>
                &nbsp;&nbsp;&nbsp;
                <Link href="/mission-statement" className="member-bio-link">Mission Statement →</Link>
              </p>
            </div>
            <div>
              <div className="mission-quote">
                <blockquote>
                  &quot;A candidate must be a role model for current high school students — exemplifying what is
                  possible through dedication, integrity, and service.&quot;
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="members-section site-section" id="members">
        <div className="section-inner">
          <span className="section-label">Inductees</span>
          <h2 className="section-title">Hall of Fame Members</h2>
          <div className="divider" />
          <MembersBrowser members={cards} />
        </div>
      </section>

      <section className="events-section site-section" id="events">
        <div className="section-inner">
          <span className="section-label" style={{ color: 'rgba(155,206,235,0.8)' }}>Ceremonies &amp; Gatherings</span>
          <h2 className="section-title">Events</h2>
          <div className="divider" />
          <div className="events-grid">
            {events.map((e) => (
              <div className="event-card" key={e.title}>
                <span className="event-date-badge">{(e.title.match(/\b(19|20)\d{2}\b/) || ['Ceremony'])[0]}</span>
                <h3 className="event-title">{e.title}</h3>
                {e.details && <p className="event-desc">{e.details}</p>}
                {!!e.forms?.length && (
                  <div className="event-links">
                    {e.forms.map((f) =>
                      f.url ? (
                        <a key={f.url} href={f.url} target="_blank" rel="noopener noreferrer">
                          {f.label} →
                        </a>
                      ) : null,
                    )}
                  </div>
                )}
              </div>
            ))}
            <div className="event-card">
              <span className="event-date-badge">Ongoing</span>
              <h3 className="event-title">Nominations Open</h3>
              <p className="event-desc">
                Know a deserving APHS graduate? Submit a nomination for consideration by our selection committee at
                any time.
              </p>
              <div className="event-links">
                <Link href="/bio-nomination">Submit a Nomination →</Link>
              </div>
            </div>
            <div className="event-card">
              <span className="event-date-badge">Give</span>
              <h3 className="event-title">Support Future Hall of Famers</h3>
              <p className="event-desc">
                The Hall of Fame is a 501(c)(3) non-profit. Virtually every dollar received goes to Asbury Park High
                School students.
              </p>
              <div className="event-links">
                <Link href="/donate">Donate →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="nominate-section site-section" id="nominate">
        <div className="section-inner">
          <div className="nominate-inner">
            <div>
              <h2>Know a Deserving Graduate?</h2>
              <p>
                The Hall of Fame relies on nominations from the community. If you know an APHS graduate who has made a
                meaningful impact in their field and in public life, we want to hear about them.
              </p>
            </div>
            <Link href="/bio-nomination" className="btn-navy">Submit a Nomination</Link>
          </div>
        </div>
      </section>
    </>
  )
}
