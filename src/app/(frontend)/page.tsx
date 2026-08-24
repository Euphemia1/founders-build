import Link from 'next/link'

import { BuildCard } from '@/components/BuildCard'
import { Container } from '@/components/Container'
import { EpisodeCard } from '@/components/EpisodeCard'
import { FounderCard } from '@/components/FounderCard'
import { SectionHeading } from '@/components/SectionHeading'
import { StoryCard } from '@/components/StoryCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()

  const [founders, builds, episodes, stories] = await Promise.all([
    payload.find({
      collection: 'founders',
      where: { featured: { equals: true } },
      limit: 4,
      sort: '-createdAt',
    }),
    payload.find({
      collection: 'builds',
      where: { featured: { equals: true } },
      limit: 3,
      sort: '-createdAt',
    }),
    payload.find({
      collection: 'podcast-episodes',
      limit: 3,
      sort: '-publishedDate',
    }),
    payload.find({
      collection: 'stories',
      limit: 3,
      sort: '-publishedDate',
    }),
  ])

  return (
    <>
      <section className="border-b border-ink">
        <Container className="grid gap-10 py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand">
              A media platform for African builders
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              These are the people building what comes next.
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ink/80">
              Founders Build tells the real story behind the products, startups, and ideas being
              built across Africa — the problem, the pivots, the failures, and the small wins.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/podcast"
                className="border-2 border-ink bg-ink px-6 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:border-brand hover:bg-brand"
              >
                Listen to the Podcast
              </Link>
              <Link
                href="/submit"
                className="border-2 border-ink px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink hover:border-brand hover:text-brand"
              >
                Submit Your Build
              </Link>
            </div>
          </div>
          <p className="border-t border-ink pt-6 text-xl font-bold uppercase tracking-tight md:border-t-0 md:border-l md:pl-8 md:pt-0">
            Build. <span className="text-brand">Share.</span> Learn. Inspire.
          </p>
        </Container>
      </section>

      {founders.docs.length > 0 && (
        <section className="py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Discover" title="Featured Founders" href="/founders" />
            <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
              {founders.docs.map((founder) => (
                <FounderCard key={founder.id} founder={founder} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {episodes.docs.length > 0 && (
        <section className="border-t border-ink bg-mist py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Listen" title="Latest Conversations" href="/podcast" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {episodes.docs.map((episode) => (
                <EpisodeCard key={episode.id} episode={episode} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {builds.docs.length > 0 && (
        <section className="py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Products" title="Selected Builds" href="/builds" />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {builds.docs.map((build) => (
                <BuildCard key={build.id} build={build} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {stories.docs.length > 0 && (
        <section className="border-t border-ink py-16 md:py-24">
          <Container>
            <SectionHeading eyebrow="Read" title="Latest Stories" href="/stories" />
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {stories.docs.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="border-t border-ink bg-ink py-16 text-paper md:py-24">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Building something?</h2>
            <p className="mt-2 max-w-md text-mist">
              Tell us what you&apos;re building — we&apos;re looking for the next founders,
              products, and stories to feature.
            </p>
          </div>
          <Link
            href="/submit"
            className="border-2 border-brand bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:bg-paper hover:text-brand"
          >
            Submit Your Build
          </Link>
        </Container>
      </section>
    </>
  )
}
