import Image from 'next/image'
import Link from 'next/link'

import type { Founder } from '@/payload-types'
import { mediaAlt, mediaUrl } from '@/lib/media'

export function FounderCard({ founder }: { founder: Founder }) {
  const photo = mediaUrl(founder.photo, 'card')

  return (
    <Link href={`/founders/${founder.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        {photo ? (
          <Image
            src={photo}
            alt={mediaAlt(founder.photo, founder.name)}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl font-bold text-ink/20">
            {founder.name.charAt(0)}
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-bold group-hover:text-brand">{founder.name}</h3>
        {founder.title && <p className="text-sm text-ink/70">{founder.title}</p>}
        {founder.company && <p className="text-sm font-semibold text-ink/90">{founder.company}</p>}
      </div>
    </Link>
  )
}
