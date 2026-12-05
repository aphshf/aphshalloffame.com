import Link from 'next/link'

const LINKS = [
  { href: '/history', label: 'History' },
  { href: '/mission-statement', label: 'Mission' },
  { href: '/#members', label: 'Members' },
  { href: '/ceremony/2021', label: 'Ceremonies' },
  { href: '/events', label: 'Events' },
  { href: '/donate', label: 'Donate' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            APHS Distinguished Alumni Hall of Fame
            <span>Asbury Park High School · New Jersey</span>
          </div>
          <ul className="footer-links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-bottom">
          &copy; {year} Asbury Park High School Distinguished Alumni Hall of Fame. All rights
          reserved. · <Link href="/sitemap.xml" style={{ color: 'inherit' }}>Sitemap</Link>
        </div>
      </div>
    </footer>
  )
}
