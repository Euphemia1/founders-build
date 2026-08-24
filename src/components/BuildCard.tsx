import Image from 'next/image'
import Link from 'next/link'

import type { Build } from '@/payload-types'
import { mediaAlt, mediaUrl } from '@/lib/media'

const stageLabel: Record<string, string> = {
  idea: 'Idea',
  building: 'Building',
  launched: 'Launched',
}

export function BuildCard({ build }: { build: Build }) {
  const logo = mediaUrl(build.logo, 'card')

  return (
    <Link
      href={`/builds/${build.slug}`}
      className="group flex flex-col border border-ink/15 p-6 transition-colors hover:border-ink"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-mist">
          {logo ? (
            <Image src={logo} alt={mediaAlt(build.logo, build.name)} width={48} height={48} className="object-cover" />
          ) : (
            <span className="text-lg font-bold text-ink/30">{build.name.charAt(0)}</span>
          )}
        </div>
        <div>
          <h3 className="text-lg font-bold group-hover:text-brand">{build.name}</h3>
          {build.stage && (
            <span className="text-xs font-bold uppercase tracking-wide text-brand">
              {stageLabel[build.stage] ?? build.stage}
            </span>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-ink/80">{build.tagline}</p>
    </Link>
  )
}
