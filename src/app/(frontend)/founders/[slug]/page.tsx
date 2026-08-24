import Image from 'next/image'
import { notFound } from 'next/navigation'

import { BuildCard } from '@/components/BuildCard'
import { Container } from '@/components/Container'
import { RichText } from '@/components/RichText'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{ slug: string }>
}

async function getFounder(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'founders',
    where: { slug: { equals: slug } },
    limit: 1,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const founder = await getFounder(slug)
  if (!founder) return {}
  return {
    title: founder.name,
    description: founder.title ? `${founder.name} — ${founder.title}` : founder.name,
  }
}

export default async function FounderPage({ params }: Args) {
  const { slug } = await params
  const founder = await getFounder(slug)
  if (!founder) notFound()

  const payload = await getPayloadClient()
  const builds = await payload.find({
    collection: 'builds',
    where: { founders: { contains: founder.id } },
    limit: 6,
  })

  const photo = mediaUrl(founder.photo, 'hero')
  const links = founder.links

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[320px_1fr]">
        <div>
          <div className="relative aspect-square overflow-hidden bg-mist">
            {photo ? (
              <Image src={photo} alt={mediaAlt(founder.photo, founder.name)} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-6xl font-bold text-ink/20">
                {founder.name.charAt(0)}
              </div>
            )}
          </div>
          {links && (links.website || links.twitter || links.linkedin) && (
            <ul className="mt-4 space-y-2 text-sm font-semibold uppercase tracking-wide">
              {links.website && (
                <li>
                  <a href={links.website} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    Website ↗
                  </a>
                </li>
              )}
              {links.twitter && (
                <li>
                  <a href={links.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    Twitter / X ↗
                  </a>
                </li>
              )}
              {links.linkedin && (
                <li>
                  <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                    LinkedIn ↗
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand">
            {founder.location ?? 'Founder'}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{founder.name}</h1>
          {(founder.title || founder.company) && (
            <p className="mt-2 text-lg text-ink/70">
              {founder.title}
              {founder.title && founder.company ? ' · ' : ''}
              {founder.company}
            </p>
          )}

          <div className="mt-8 border-t border-ink pt-8">
            <RichText data={founder.bio} />
          </div>

          {builds.docs.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold">Building</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {builds.docs.map((build) => (
                  <BuildCard key={build.id} build={build} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
