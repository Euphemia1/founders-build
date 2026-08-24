import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { StoryCard } from '@/components/StoryCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Stories',
  description: 'Written stories, insights, lessons, and perspectives from builders.',
}

export default async function StoriesPage() {
  const payload = await getPayloadClient()
  const stories = await payload.find({
    collection: 'stories',
    limit: 100,
    sort: '-publishedDate',
  })

  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-ink pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Read</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Stories</h1>
        <p className="mt-4 max-w-xl text-ink/70">
          Lessons, perspectives, and behind-the-build stories from founders and the Founders
          Build team.
        </p>
      </header>

      {stories.docs.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="We're just getting started"
            body="Founders Build is brand new — our first stories are on the way. In the meantime, check out the podcast or follow along on social."
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {stories.docs.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      )}
    </Container>
  )
}
