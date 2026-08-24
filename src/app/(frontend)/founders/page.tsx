import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { FounderCard } from '@/components/FounderCard'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Founders',
  description: 'Profiles and stories of the entrepreneurs, developers, and creators building across Africa.',
}

export default async function FoundersPage() {
  const payload = await getPayloadClient()
  const founders = await payload.find({
    collection: 'founders',
    limit: 100,
    sort: '-createdAt',
  })

  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-ink pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">People</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Founders</h1>
        <p className="mt-4 max-w-xl text-ink/70">
          The entrepreneurs, developers, and creators turning ideas into real products and
          businesses.
        </p>
      </header>

      {founders.docs.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="Founder profiles are coming soon"
            body="We're onboarding the first founders to feature. Check back shortly, or submit your own build."
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {founders.docs.map((founder) => (
            <FounderCard key={founder.id} founder={founder} />
          ))}
        </div>
      )}
    </Container>
  )
}
