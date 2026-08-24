import type { CollectionConfig } from 'payload'

export const Builds: CollectionConfig = {
  slug: 'builds',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'stage', 'featured'],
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
        description: 'Used in the URL, e.g. /builds/your-slug',
      },
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
      admin: { description: 'One line describing what it does' },
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'founders',
      type: 'relationship',
      relationTo: 'founders',
      hasMany: true,
    },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Fintech', value: 'fintech' },
        { label: 'Health', value: 'health' },
        { label: 'Commerce', value: 'commerce' },
        { label: 'AI / ML', value: 'ai' },
        { label: 'Developer Tools', value: 'devtools' },
        { label: 'Media', value: 'media' },
        { label: 'Logistics', value: 'logistics' },
        { label: 'Education', value: 'education' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'stage',
      type: 'select',
      defaultValue: 'building',
      options: [
        { label: 'Idea', value: 'idea' },
        { label: 'Building', value: 'building' },
        { label: 'Launched', value: 'launched' },
      ],
    },
    {
      name: 'links',
      type: 'group',
      fields: [
        { name: 'website', type: 'text' },
        { name: 'github', type: 'text' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
