import type { CollectionConfig } from 'payload'

export const PodcastEpisodes: CollectionConfig = {
  slug: 'podcast-episodes',
  labels: {
    singular: 'Podcast Episode',
    plural: 'Podcast Episodes',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'episodeNumber', 'publishedDate', '_status'],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return {
        _status: {
          equals: 'published',
        },
      }
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Used in the URL, e.g. /podcast/your-slug',
      },
    },
    {
      name: 'episodeNumber',
      type: 'number',
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'coverArt',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'guest',
      type: 'relationship',
      relationTo: 'founders',
      hasMany: true,
    },
    {
      name: 'embedUrl',
      type: 'text',
      admin: {
        description: 'Spotify, YouTube, or Apple Podcasts embed/share URL',
      },
    },
    {
      name: 'audioFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional: upload an audio file instead of / alongside an embed URL',
      },
    },
    {
      name: 'publishedDate',
      type: 'date',
      admin: {
        date: { pickerAppearance: 'dayOnly' },
      },
    },
  ],
}
