import Image from 'next/image'
import Link from 'next/link'

import type { PodcastEpisode } from '@/payload-types'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { formatDate } from '@/lib/format'

export function EpisodeCard({ episode }: { episode: PodcastEpisode }) {
  const cover = mediaUrl(episode.coverArt, 'card')

  return (
    <Link
      href={`/podcast/${episode.slug}`}
      className="group flex gap-5 border border-ink/15 p-5 transition-colors hover:border-ink"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-mist">
        {cover ? (
          <Image src={cover} alt={mediaAlt(episode.coverArt, episode.title)} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl font-bold text-ink/20">
            ▶
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <p className="text-xs font-bold uppercase tracking-wide text-brand">
          {episode.episodeNumber ? `Episode ${episode.episodeNumber}` : 'Founders Build Podcast'}
          {episode.publishedDate ? ` · ${formatDate(episode.publishedDate)}` : ''}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-brand">{episode.title}</h3>
      </div>
    </Link>
  )
}
