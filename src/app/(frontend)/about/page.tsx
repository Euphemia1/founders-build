import type { Metadata } from 'next'

import { Container } from '@/components/Container'

export const metadata: Metadata = {
  title: 'About',
  description: 'The mission and philosophy behind Founders Build.',
}

export default function AboutPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">About</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          We tell the real story behind the build.
        </h1>

        <div className="mt-10 space-y-6 border-t border-ink pt-10 text-lg leading-relaxed text-ink/80">
          <p>
            Founders Build is a media and storytelling platform focused on the people, ideas,
            products, startups, and businesses being built across Africa.
          </p>
          <p>
            Every finished product hides a messier story — the problem that sparked it, the
            failures along the way, the pivots nobody talks about, the small wins that kept
            someone going. We exist to surface that story.
          </p>
          <p>
            Through the Founders Build Podcast, founder profiles, and written stories, we
            showcase the entrepreneurs, developers, creators, and problem-solvers turning ideas
            into real products — and we tell the truth about what it actually takes to build.
          </p>
          <p className="text-2xl font-bold text-ink">Build. Share. Learn. Inspire.</p>
          <p>
            Our goal is simple: discover and amplify the builders shaping what comes next. If
            that&apos;s you, we want to hear from you.
          </p>
        </div>

        <div className="mt-10">
          <a
            href="/submit"
            className="inline-block border-2 border-ink bg-ink px-6 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:border-brand hover:bg-brand"
          >
            Submit Your Build
          </a>
        </div>
      </div>
    </Container>
  )
}
