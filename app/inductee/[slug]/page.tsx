import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getInductee, getInductees, photoFor, REVALIDATE_SECONDS } from 'lib/sanity'
import PortableText from 'lib/PortableText'
import { generateMemberMetaData } from 'utils/helpers'
import BioPhoto from 'components/site/BioPhoto'

export const revalidate = REVALIDATE_SECONDS
export const dynamicParams = true

export async function generateStaticParams() {
  const all = await getInductees()
  return all.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const m = await getInductee(params.slug)
  if (!m) return {}
  return generateMemberMetaData(m.name, m.classYear, m.inductedYear)
}

export default async function InducteePage({ params }: { params: { slug: string } }) {
  const [m, all] = await Promise.all([getInductee(params.slug), getInductees()])
  if (!m) notFound()

  const sameYear = all.filter((x) => x.inductedYear === m.inductedYear)
  const i = sameYear.findIndex((x) => x.slug === m.slug)
  const prev = i > 0 ? sameYear[i - 1] : null
  const next = i >= 0 && i < sameYear.length - 1 ? sameYear[i + 1] : null

  return (
    <>
      <div className="page-header">
        <div className="section-inner">
          <span className="section-label">Hall of Fame Inductee</span>
          <h1>{m.name}</h1>
          <div className="bio-facts">
            {m.classYear && (
              <div>
                <span className="bio-fact-label">APHS Class of</span>
                <span className="bio-fact-value">{m.classYear}</span>
              </div>
            )}
            {m.inductedYear && (
              <div>
                <span className="bio-fact-label">Inducted</span>
                <span className="bio-fact-value">{m.inductedYear}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="page-body">
        <div className="bio-grid">
          <BioPhoto src={photoFor(m.slug, m.photoUrl, 800)} alt={m.name} />
          <div className="bio-text">
            {m.biography?.length ? (
              <PortableText blocks={m.biography} />
            ) : m.bioHtml ? (
              <div dangerouslySetInnerHTML={{ __html: m.bioHtml }} />
            ) : (
              <p>Biography coming soon.</p>
            )}
            <div className="bio-nav">
              {prev ? (
                <Link href={`/inductee/${prev.slug}`}>
                  <span>← Previous {m.inductedYear} inductee</span>
                  {prev.name}
                </Link>
              ) : <div />}
              {next ? (
                <Link href={`/inductee/${next.slug}`} style={{ textAlign: 'right' }}>
                  <span>Next {m.inductedYear} inductee →</span>
                  {next.name}
                </Link>
              ) : <div />}
            </div>
            <Link className="bio-back" href="/#members">← All Inductees</Link>
          </div>
        </div>
      </div>
    </>
  )
}
