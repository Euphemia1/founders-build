import Link from 'next/link'

import { Container } from './Container'
import { Logo } from './Logo'

const links = [
  { href: '/founders', label: 'Founders' },
  { href: '/builds', label: 'Builds' },
  { href: '/stories', label: 'Stories' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/about', label: 'About' },
]

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" className="text-ink">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-ink transition-colors hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="/submit"
            className="hidden border-2 border-ink bg-ink px-4 py-2 text-sm font-bold uppercase tracking-wide text-paper transition-colors hover:border-brand hover:bg-brand sm:inline-block"
          >
            Submit Your Build
          </Link>
          <details className="group relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border-2 border-ink">
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 20 14" className="h-3.5 w-5" aria-hidden="true">
                <path d="M0 1h20M0 7h20M0 13h20" stroke="currentColor" strokeWidth="2" />
              </svg>
            </summary>
            <nav className="absolute right-0 top-12 w-56 border-2 border-ink bg-paper p-2 shadow-none">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block px-3 py-2 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-mist"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/submit"
                className="mt-1 block bg-brand px-3 py-2 text-sm font-bold uppercase tracking-wide text-paper"
              >
                Submit Your Build
              </Link>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  )
}
