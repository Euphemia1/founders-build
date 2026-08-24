import type { Metadata } from 'next'

import { BuildCard } from '@/components/BuildCard'
import { Container } from '@/components/Container'
import { EmptyState } from '@/components/EmptyState'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Builds',
  description: 'Products, startups, apps, and projects being built across Africa.',
}

export default async function BuildsPage() {
  const payload = await getPayloadClient()
  const builds = await payload.find({
    collection: 'builds',
    limit: 100,
    sort: '-createdAt',
  })

  return (
    <Container className="py-16 md:py-24">
      <header className="border-b border-ink pb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Products</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Builds</h1>
        <p className="mt-4 max-w-xl text-ink/70">
          Startups, apps, and projects being built — from first idea to shipped product.
        </p>
      </header>

      {builds.docs.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title="No builds featured yet"
            body="We're gathering the first wave of builds to showcase. Know someone building something great? Have them submit it."
          />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {builds.docs.map((build) => (
            <BuildCard key={build.id} build={build} />
          ))}
        </div>
      )}
    </Container>
  )
}
