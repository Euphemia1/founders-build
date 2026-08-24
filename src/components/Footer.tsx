import Link from 'next/link'

import { Container } from './Container'
import { Logo } from './Logo'

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/founders', label: 'Founders' },
      { href: '/builds', label: 'Builds' },
      { href: '/stories', label: 'Stories' },
      { href: '/podcast', label: 'Podcast' },
    ],
  },
  {
    title: 'Founders Build',
    links: [
      { href: '/about', label: 'About' },
      { href: '/submit', label: 'Submit Your Build' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo wordmarkColor="#ffffff" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
            A media platform for the founders, developers, and creators building what comes
            next across Africa. Build. Share. Learn. Inspire.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand">{col.title}</h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-mist hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-col gap-2 border-t border-white/20 py-6 text-xs text-mist md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Founders Build. All rights reserved.</p>
        <p>Built by builders, for builders.</p>
      </Container>
    </footer>
  )
}
