import 'dotenv/config'
import config from '../payload.config'
import { getPayload } from 'payload'

import { richTextFromParagraphs } from './richtext'

async function run() {
  const payload = await getPayload({ config })

  const founders = [
    {
      name: 'Amara Chikwe',
      slug: 'amara-chikwe',
      title: 'Co-founder & CEO',
      company: 'Lantern Pay',
      location: 'Lagos, Nigeria',
      featured: true,
      bio: richTextFromParagraphs([
        'Amara spent six years building payments infrastructure at a Lagos fintech before starting Lantern Pay, a checkout layer for small merchants selling on WhatsApp and Instagram.',
        'She talks openly about the eighteen months Lantern Pay spent with almost no revenue, and what changed once the team stopped building for banks and started building for the merchants who actually used the product.',
      ]),
      links: { website: 'https://example.com', twitter: 'https://twitter.com', linkedin: 'https://linkedin.com' },
    },
    {
      name: 'Kwame Boateng',
      slug: 'kwame-boateng',
      title: 'Founder',
      company: 'Fieldstack',
      location: 'Accra, Ghana',
      featured: true,
      bio: richTextFromParagraphs([
        "Kwame builds offline-first data collection tools for agricultural cooperatives. Fieldstack started as a spreadsheet he built for his uncle's cocoa cooperative and grew into software used by a dozen co-ops across Ghana.",
      ]),
      links: { website: 'https://example.com' },
    },
    {
      name: 'Naledi Dube',
      slug: 'naledi-dube',
      title: 'Co-founder & CTO',
      company: 'Riverbed Health',
      location: 'Johannesburg, South Africa',
      featured: true,
      bio: richTextFromParagraphs([
        'Naledi is an engineer turned founder building appointment and referral infrastructure for community clinics. She previously led backend engineering at a logistics startup before going all-in on Riverbed Health.',
      ]),
      links: { twitter: 'https://twitter.com', linkedin: 'https://linkedin.com' },
    },
    {
      name: 'Tendai Moyo',
      slug: 'tendai-moyo',
      title: 'Founder',
      company: 'Kanzu Labs',
      location: 'Kigali, Rwanda',
      featured: true,
      bio: richTextFromParagraphs([
        'Tendai is a self-taught developer building developer tooling for teams shipping software across East Africa, starting with a lightweight CI product built to work well on unreliable connections.',
      ]),
      links: { website: 'https://example.com', linkedin: 'https://linkedin.com' },
    },
  ]

  const founderDocs: Record<string, number> = {}

  for (const founder of founders) {
    const existing = await payload.find({
      collection: 'founders',
      where: { slug: { equals: founder.slug } },
      limit: 1,
    })
    const doc =
      existing.docs[0] ??
      (await payload.create({ collection: 'founders', data: founder }))
    founderDocs[founder.slug] = doc.id
  }

  const builds = [
    {
      name: 'Lantern Pay',
      slug: 'lantern-pay',
      tagline: 'Checkout links for merchants selling on WhatsApp and Instagram.',
      category: 'fintech' as const,
      stage: 'launched' as const,
      featured: true,
      founders: [founderDocs['amara-chikwe']],
      description: richTextFromParagraphs([
        'Lantern Pay lets small merchants generate a shareable checkout link in under a minute, without a website, a developer, or a bank integration of their own.',
        'Since launch, Lantern Pay has processed payments for over 3,000 informal merchants across Nigeria.',
      ]),
      links: { website: 'https://example.com' },
    },
    {
      name: 'Fieldstack',
      slug: 'fieldstack',
      tagline: 'Offline-first data collection for agricultural cooperatives.',
      category: 'other' as const,
      stage: 'building' as const,
      featured: true,
      founders: [founderDocs['kwame-boateng']],
      description: richTextFromParagraphs([
        'Fieldstack replaces paper logbooks with a simple mobile app that works without an internet connection and syncs once a signal is available.',
      ]),
      links: {},
    },
    {
      name: 'Riverbed Health',
      slug: 'riverbed-health',
      tagline: 'Appointment and referral infrastructure for community clinics.',
      category: 'health' as const,
      stage: 'building' as const,
      featured: true,
      founders: [founderDocs['naledi-dube']],
      description: richTextFromParagraphs([
        'Riverbed Health gives community clinics a simple way to manage appointments and refer patients to specialists, with a focus on low-bandwidth environments.',
      ]),
      links: {},
    },
    {
      name: 'Kanzu CI',
      slug: 'kanzu-ci',
      tagline: 'A CI/CD tool built to work well on slow and unreliable connections.',
      category: 'devtools' as const,
      stage: 'idea' as const,
      featured: false,
      founders: [founderDocs['tendai-moyo']],
      description: richTextFromParagraphs([
        'Kanzu CI is an early-stage idea: continuous integration tooling designed from the ground up for teams working on unreliable connections, with aggressive caching and resumable builds.',
      ]),
      links: {},
    },
  ]

  for (const build of builds) {
    const existing = await payload.find({
      collection: 'builds',
      where: { slug: { equals: build.slug } },
      limit: 1,
    })
    if (!existing.docs[0]) {
      await payload.create({ collection: 'builds', data: build })
    }
  }

  const episodes = [
    {
      title: 'Building payments for merchants banks ignore',
      slug: 'amara-chikwe-lantern-pay',
      episodeNumber: 3,
      guest: [founderDocs['amara-chikwe']],
      publishedDate: new Date('2026-07-14').toISOString(),
      description: richTextFromParagraphs([
        'Amara Chikwe joins the podcast to talk about eighteen months of near-zero revenue, why Lantern Pay almost pivoted twice, and what it took to earn trust with merchants who had been burned by fintech before.',
      ]),
    },
    {
      title: "Replacing your uncle's spreadsheet with real software",
      slug: 'kwame-boateng-fieldstack',
      episodeNumber: 2,
      guest: [founderDocs['kwame-boateng']],
      publishedDate: new Date('2026-06-30').toISOString(),
      description: richTextFromParagraphs([
        "Kwame Boateng on how Fieldstack started as a favor for a family cooperative, why offline-first was non-negotiable, and the lesson he learned rebuilding the product three times before it stuck.",
      ]),
    },
    {
      title: 'Engineering leader to founder: the hardest parts nobody warns you about',
      slug: 'naledi-dube-riverbed-health',
      episodeNumber: 1,
      guest: [founderDocs['naledi-dube']],
      publishedDate: new Date('2026-06-16').toISOString(),
      description: richTextFromParagraphs([
        'In the first episode of the Founders Build Podcast, Naledi Dube talks about leaving a comfortable engineering leadership role to build Riverbed Health, and the operational chaos nobody warns you about in the first year.',
      ]),
    },
  ]

  for (const episode of episodes) {
    const existing = await payload.find({
      collection: 'podcast-episodes',
      where: { slug: { equals: episode.slug } },
      limit: 1,
    })
    if (!existing.docs[0]) {
      await payload.create({
        collection: 'podcast-episodes',
        data: { ...episode, _status: 'published' },
      })
    }
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
