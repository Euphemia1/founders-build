import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { PodcastEmbed } from '@/components/PodcastEmbed'
import { RichText } from '@/components/RichText'
import { formatDate } from '@/lib/format'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'
import type { Founder } from '@/payload-types'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{ slug: string }>
}

async function getEpisode(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'podcast-episodes',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const episode = await getEpisode(slug)
  if (!episode) return {}
  return { title: episode.title }
}

export default async function EpisodePage({ params }: Args) {
  const { slug } = await params
  const episode = await getEpisode(slug)
  if (!episode) notFound()

  const cover = mediaUrl(episode.coverArt, 'hero')
  const guests = (episode.guest ?? []).filter(
    (g): g is Founder => typeof g === 'object' && g !== null,
  )

  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="grid gap-8 md:grid-cols-[200px_1fr] md:items-start">
          <div className="relative aspect-square overflow-hidden bg-mist">
            {cover ? (
              <Image src={cover} alt={mediaAlt(episode.coverArt, episode.title)} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl font-bold text-ink/20">
                ▶
              </div>
            )}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand">
              {episode.episodeNumber ? `Episode ${episode.episodeNumber}` : 'Founders Build Podcast'}
              {episode.publishedDate ? ` · ${formatDate(episode.publishedDate)}` : ''}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">{episode.title}</h1>
            {guests.length > 0 && (
              <p className="mt-2 text-sm font-semibold text-ink/70">
                With{' '}
                {guests.map((g, i) => (
                  <span key={g.id}>
                    <Link href={`/founders/${g.slug}`} className="hover:text-brand">
                      {g.name}
                    </Link>
                    {i < guests.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8">
          <PodcastEmbed episode={episode} />
        </div>

        <div className="mt-10 border-t border-ink pt-10">
          <RichText data={episode.description} />
        </div>
      </div>
    </Container>
  )
}
