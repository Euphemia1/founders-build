import Image from 'next/image'
import Link from 'next/link'

import type { Story } from '@/payload-types'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { formatDate } from '@/lib/format'

export function StoryCard({ story }: { story: Story }) {
  const cover = mediaUrl(story.coverImage, 'card')

  return (
    <Link href={`/stories/${story.slug}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {cover ? (
          <Image
            src={cover}
            alt={mediaAlt(story.coverImage, story.title)}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm font-bold uppercase tracking-wide text-ink/30">
            Founders Build
          </div>
        )}
      </div>
      <div className="mt-3">
        {story.publishedDate && (
          <p className="text-xs font-bold uppercase tracking-wide text-brand">
            {formatDate(story.publishedDate)}
          </p>
        )}
        <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-brand">{story.title}</h3>
        {story.excerpt && <p className="mt-1 text-sm text-ink/70">{story.excerpt}</p>}
      </div>
    </Link>
  )
}
