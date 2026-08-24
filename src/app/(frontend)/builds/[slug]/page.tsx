import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { RichText } from '@/components/RichText'
import { mediaAlt, mediaUrl } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'
import type { Founder } from '@/payload-types'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{ slug: string }>
}

const stageLabel: Record<string, string> = {
  idea: 'Idea',
  building: 'Building',
  launched: 'Launched',
}

async function getBuild(slug: string) {
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'builds',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return result.docs[0] ?? null
}

export async function generateMetadata({ params }: Args) {
  const { slug } = await params
  const build = await getBuild(slug)
  if (!build) return {}
  return {
    title: build.name,
    description: build.tagline,
  }
}

export default async function BuildPage({ params }: Args) {
  const { slug } = await params
  const build = await getBuild(slug)
  if (!build) notFound()

  const logo = mediaUrl(build.logo, 'hero')
  const founders = (build.founders ?? []).filter(
    (f): f is Founder => typeof f === 'object' && f !== null,
  )

  return (
    <Container className="py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[320px_1fr]">
        <div>
          <div className="relative aspect-square overflow-hidden bg-mist">
            {logo ? (
              <Image src={logo} alt={mediaAlt(build.logo, build.name)} fill className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-6xl font-bold text-ink/20">
                {build.name.charAt(0)}
              </div>
            )}
          </div>

          {(build.links?.website || build.links?.github) && (
            <ul className="mt-4 space-y-2 text-sm font-semibold uppercase tracking-wide">
              {build.links?.website && (
                <li>
                  <a
                    href={build.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand"
                  >
                    Visit Website ↗
                  </a>
                </li>
              )}
              {build.links?.github && (
                <li>
                  <a
                    href={build.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand"
                  >
                    GitHub ↗
                  </a>
                </li>
              )}
            </ul>
          )}

          {founders.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-ink/50">
                Founders
              </h3>
              <ul className="mt-2 space-y-1">
                {founders.map((founder) => (
                  <li key={founder.id}>
                    <Link href={`/founders/${founder.slug}`} className="font-semibold hover:text-brand">
                      {founder.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div>
          {build.stage && (
            <p className="text-xs font-bold uppercase tracking-widest text-brand">
              {stageLabel[build.stage] ?? build.stage}
            </p>
          )}
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{build.name}</h1>
          <p className="mt-3 text-lg text-ink/70">{build.tagline}</p>

          <div className="mt-8 border-t border-ink pt-8">
            <RichText data={build.description} />
          </div>
        </div>
      </div>
    </Container>
  )
}
