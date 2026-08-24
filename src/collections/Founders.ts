import type { CollectionConfig } from 'payload'

export const Founders: CollectionConfig = {
  slug: 'founders',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'title', 'company', 'featured'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Used in the URL, e.g. /founders/your-slug',
      },
    },
    {
      name: 'title',
      type: 'text',
      admin: { description: 'Role or title, e.g. "Co-founder & CEO"' },
    },
    {
      name: 'company',
      type: 'text',
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'bio',
      type: 'richText',
    },
    {
      name: 'links',
      type: 'group',
      fields: [
        { name: 'website', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'linkedin', type: 'text' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
