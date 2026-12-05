// Reads content from the Hall of Fame's Sanity project (4ji2fh85).
// If Sanity can't be reached, falls back to the copies in /db so the site never goes blank.
import membersJson from 'db/members.json'
import eventsJson from 'db/events.json'

const PROJECT_ID = '4ji2fh85'
const DATASET = 'production'
const API = `https://${PROJECT_ID}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}`
export const REVALIDATE_SECONDS = 60

export type PTSpan = { _type: 'span'; _key?: string; text: string; marks?: string[] }
export type PTBlock = {
  _type: 'block'
  _key?: string
  style?: string
  listItem?: string
  markDefs?: { _key: string; _type: string; href?: string }[]
  children: PTSpan[]
}

export type Inductee = {
  name: string
  lastName: string
  slug: string
  classYear: string
  inductedYear: string
  photoUrl: string | null
  biography?: PTBlock[] | null
  bioHtml?: string | null
}

export type EventItem = {
  title: string
  details?: string
  forms?: { label?: string; url?: string; title?: string }[]
}

const CLOUDINARY = 'https://res.cloudinary.com/deamre9fk/image/upload/'

export function photoFor(slug: string, sanityUrl?: string | null, width = 600) {
  if (sanityUrl) return `${sanityUrl}?w=${width}&fit=max&auto=format`
  return `${CLOUDINARY}c_limit,w_${width},f_auto,q_auto/site/Members/${slug}`
}

async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(API)
  url.searchParams.set('query', groq)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v))
  const res = await fetch(url.toString(), { next: { revalidate: REVALIDATE_SECONDS } })
  if (!res.ok) throw new Error(`Sanity ${res.status}`)
  const json = await res.json()
  return json.result as T
}

const FIELDS = `name, lastName, "slug": slug.current, classYear, inductedYear, "photoUrl": photo.asset->url`

function fallbackMember(m: (typeof membersJson)[0], withBio = false): Inductee {
  return {
    name: m.name,
    lastName: m.lastName,
    slug: m.slug,
    classYear: m.class,
    inductedYear: m.inducted,
    photoUrl: null,
    biography: null,
    bioHtml: withBio ? m.biography.replace(/<\.>/g, '<em>') : null,
  }
}

const bySortName = (a: Inductee, b: Inductee) =>
  (a.lastName || a.name).localeCompare(b.lastName || b.name)

export async function getInductees(): Promise<Inductee[]> {
  try {
    const list = await query<Inductee[]>(`*[_type=="inductee" && defined(slug.current)]{${FIELDS}}`)
    if (Array.isArray(list) && list.length) return list.sort(bySortName)
  } catch (e) {
    console.error('Sanity unavailable, using local data', e)
  }
  return membersJson.map((m) => fallbackMember(m)).sort(bySortName)
}

export async function getInductee(slug: string): Promise<Inductee | null> {
  try {
    const one = await query<Inductee | null>(
      `*[_type=="inductee" && slug.current==$slug][0]{${FIELDS}, biography}`,
      { slug },
    )
    if (one) return one
  } catch (e) {
    console.error('Sanity unavailable, using local data', e)
  }
  const m = membersJson.find((x) => x.slug === slug)
  return m ? fallbackMember(m, true) : null
}

export async function getEvents(): Promise<EventItem[]> {
  try {
    const list = await query<EventItem[]>(`*[_type=="event"] | order(_createdAt desc){title, details, forms[]{label, url, title}}`)
    if (Array.isArray(list)) return list
  } catch (e) {
    console.error('Sanity unavailable, using local data', e)
  }
  return eventsJson.map((e: any) => ({
    title: e.title,
    details: e.details,
    forms: (e.forms || []).map((f: any) => ({ label: f.btnLabel, url: f.btnUrl, title: f.formTitle })),
  }))
}

export type NominationPage = {
  heading: string
  intro?: string
  criteria: string[]
  formFields: string[]
  contacts: { name: string; email: string }[]
  mailingAddress?: string
  pdfUrl?: string | null
}

export const DEFAULT_NOMINATION: NominationPage = {
  heading: 'Candidate Nomination Information',
  intro:
    'Know an Asbury Park High School graduate who deserves to be recognized? Gather the information below and send it to one of our committee members. You can also print this page and fill it in by hand.',
  criteria: [
    'A candidate for admission into the Hall of Fame must have distinguished himself or herself in their chosen field or endeavor.',
    'A candidate must be a role model for current high school students.',
    "The selection committee will give particular emphasis to a candidate's public service and to the contributions the candidate has made to society.",
  ],
  formFields: [
    'Your name',
    'Your address',
    'Your telephone (home and cell)',
    'Your email address',
    'Name of candidate',
    "Candidate's current address",
    "Candidate's telephone (home and cell)",
    "Candidate's email address",
    'Year your candidate graduated Asbury Park High School',
  ],
  contacts: [
    { name: 'Paul Chaiet', email: 'pfc401@verizon.net' },
    { name: 'Tyshawn Jenkins', email: 'usafjenkins7@gmail.com' },
  ],
}

export async function getNominationPage(): Promise<NominationPage> {
  try {
    const doc = await query<Partial<NominationPage> | null>(
      `*[_type=="nominationPage"][0]{heading, intro, criteria, formFields, contacts[]{name, email}, mailingAddress, "pdfUrl": formPdf.asset->url}`,
    )
    if (doc) {
      return {
        ...DEFAULT_NOMINATION,
        ...Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && !v.length))),
      } as NominationPage
    }
  } catch (e) {
    console.error('Sanity unavailable, using default nomination page', e)
  }
  return DEFAULT_NOMINATION
}
