import { mediaUrl } from '@/lib/media'
import type { PodcastEpisode } from '@/payload-types'

function toEmbedSrc(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.includes('spotify.com')) {
      return url.includes('/embed/') ? url : url.replace('open.spotify.com/', 'open.spotify.com/embed/')
    }
    if (u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be')) {
      const id = u.hostname.includes('youtu.be')
        ? u.pathname.slice(1)
        : u.searchParams.get('v')
      return id ? `https://www.youtube.com/embed/${id}` : url
    }
    return null
  } catch {
    return null
  }
}

export function PodcastEmbed({ episode }: { episode: PodcastEpisode }) {
  const embedSrc = episode.embedUrl ? toEmbedSrc(episode.embedUrl) : null
  const audioUrl = mediaUrl(episode.audioFile)

  if (embedSrc) {
    return (
      <iframe
        src={embedSrc}
        title={episode.title}
        className="h-[152px] w-full border border-ink"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      />
    )
  }

  if (audioUrl) {
    return (
      <audio controls className="w-full">
        <source src={audioUrl} />
      </audio>
    )
  }

  if (episode.embedUrl) {
    return (
      <a
        href={episode.embedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block border-2 border-ink px-6 py-3 text-sm font-bold uppercase tracking-wide hover:border-brand hover:text-brand"
      >
        Listen to this episode ↗
      </a>
    )
  }

  return <p className="text-sm text-ink/60">Audio for this episode is coming soon.</p>
}
