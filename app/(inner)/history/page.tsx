import PageTitle from 'components/shared/PageTitle'
import home from 'db/home.json'
import { Metadata } from 'next'
import { getPageSEO } from 'utils/helpers'

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageSEO('/history')
  return { title: page?.title, description: page?.description }
}

const Page = () => (
  <>
    <PageTitle title="History" />
    <div className="bio-text" style={{ padding: '0 1rem', maxWidth: 820 }} dangerouslySetInnerHTML={{ __html: home?.history }} />
  </>
)

export default Page
