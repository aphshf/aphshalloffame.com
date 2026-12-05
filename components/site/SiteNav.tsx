'use client'
import Link from 'next/link'
import { useState } from 'react'

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#members', label: 'Members' },
  { href: '/#events', label: 'Events' },
  { href: '/bio-nomination', label: 'Nominate' },
  { href: '/contact', label: 'Contact' },
]

export default function SiteNav() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <nav className="site-nav">
        <Link className="nav-brand" href="/">
          APHS Hall of Fame
          <span>Distinguished Alumni</span>
        </Link>
        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <button
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>
      <div className={`nav-mobile ${open ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </div>
    </>
  )
}
