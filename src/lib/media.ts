import type { Media } from '@/payload-types'

type MediaLike = Media | number | string | null | undefined

export function mediaUrl(media: MediaLike, size?: 'thumbnail' | 'card' | 'hero'): string | null {
  if (!media || typeof media !== 'object') return null

  if (size && media.sizes?.[size]?.url) {
    return media.sizes[size]!.url as string
  }

  return media.url ?? null
}

export function mediaAlt(media: MediaLike, fallback = ''): string {
  if (!media || typeof media !== 'object') return fallback
  return media.alt || fallback
}
