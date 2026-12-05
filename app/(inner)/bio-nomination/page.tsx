import PageTitle from 'components/shared/PageTitle'
import PrintButton from 'components/site/PrintButton'
import { Metadata } from 'next'
import { getNominationPage, REVALIDATE_SECONDS } from 'lib/sanity'
import { getPageSEO } from 'utils/helpers'

export const revalidate = REVALIDATE_SECONDS

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSEO('/bio-nomination')
  return { title: page?.title, description: page?.description }
}

export default async function BioNomination() {
  const p = await getNominationPage()
  const subject = encodeURIComponent('Hall of Fame Nomination')

  return (
    <div className="nomination">
      <div className="no-print">
        <PageTitle title="Nominate a Graduate" />
      </div>
      <div style={{ padding: '0 1rem' }}>
        {p.intro && <p className="nom-intro no-print">{p.intro}</p>}

        <div className="nom-actions no-print">
          <PrintButton />
          {p.pdfUrl && (
            <a className="btn-outline-dark" href={`${p.pdfUrl}?dl=`} target="_blank" rel="noopener noreferrer">
              Download PDF
            </a>
          )}
        </div>

        <div className="nom-form">
          <h2 className="nom-form-title">
            Asbury Park High School Distinguished Alumni Hall of Fame
            <span>{p.heading}</span>
          </h2>

          <div className="nom-fields">
            {p.formFields.map((f) => (
              <div className="nom-field" key={f}>
                <span className="nom-field-label">{f}</span>
                <span className="nom-field-line" />
              </div>
            ))}
          </div>

          <h3 className="nom-sub">Information to Obtain from Your Candidate</h3>
          <ol className="nom-criteria">
            {p.criteria.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>

          <h3 className="nom-sub">Please Send Completed Forms To</h3>
          <ul className="nom-contacts">
            {p.contacts.map((c) => (
              <li key={c.email}>
                <strong>{c.name}</strong> — <a href={`mailto:${c.email}?subject=${subject}`}>{c.email}</a>
              </li>
            ))}
          </ul>
          {p.mailingAddress && <p className="nom-mail">Or mail to: {p.mailingAddress}</p>}
        </div>
      </div>
    </div>
  )
}
