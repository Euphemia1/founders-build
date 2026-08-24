import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { EpisodeCard } from '@/components/EpisodeCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Podcast',
  description: 'The Founders Build Podcast — conversations with founders and builders about what it actually takes to build.',
}

export default async function PodcastPage() {
  const payload = await getPayloadClient()
  const episodes = await payload.find({
    collection: 'podcast-episodes',
    limit: 100,
    sort: '-publishedDate',
  })

  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-ink pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Listen</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          The Founders Build Podcast
        </h1>
        <p className="mt-4 max-w-xl text-ink/70">
          Real conversations with founders and builders about their journey — the idea, the
          grind, the pivots, and what it actually takes to build.
        </p>
      </header>

      {episodes.docs.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="First episodes dropping soon"
            body="We're recording the first season of the Founders Build Podcast. Check back soon for the first conversations."
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {episodes.docs.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      )}
    </Container>
  )
}
