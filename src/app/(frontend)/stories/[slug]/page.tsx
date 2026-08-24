import Image from 'next/image'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { RichText } from '@/components/RichText'
import { formatDate } from '@/lib/format'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'
import type { Founder } from '@/payload-types'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{ slug: string }>
}

async function getStory(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'stories',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const story = await getStory(slug)
  if (!story) return {}
  return {
    title: story.title,
    description: story.excerpt ?? story.title,
  }
}

export default async function StoryPage({ params }: Args) {
  const { slug } = await params
  const story = await getStory(slug)
  if (!story) notFound()

  const cover = mediaUrl(story.coverImage, 'hero')
  const author = typeof story.author === 'object' ? (story.author as Founder | null) : null

  return (
    <article>
      {cover && (
        <div className="relative aspect-[16/7] w-full bg-mist">
          <Image src={cover} alt={mediaAlt(story.coverImage, story.title)} fill priority className="object-cover" />
        </div>
      )}
      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl">
          {story.publishedDate && (
            <p className="text-xs font-bold uppercase tracking-widest text-brand">
              {formatDate(story.publishedDate)}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">{story.title}</h1>
          {author && <p className="mt-4 text-sm font-semibold text-ink/70">By {author.name}</p>}

          <div className="mt-10 border-t border-ink pt-10">
            <RichText data={story.content} />
          </div>

          {story.tags && story.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2">
              {story.tags.map((t, i) => (
                <span key={i} className="border border-ink/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
                  {t.tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Container>
    </article>
  )
}
