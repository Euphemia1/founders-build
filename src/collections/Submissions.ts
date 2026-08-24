import type { CollectionConfig } from 'payload'

export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: {
    singular: 'Submission',
    plural: 'Submissions',
  },
  admin: {
    useAsTitle: 'buildName',
    defaultColumns: ['buildName', 'name', 'email', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => Boolean(user),
    create: () => true,
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Your name',
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'buildName',
      type: 'text',
      required: true,
      label: 'Build / project name',
    },
    {
      name: 'link',
      type: 'text',
      label: 'Link (website, GitHub, demo, etc.)',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Tell us about what you built',
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Reviewed', value: 'reviewed' },
        { label: 'Accepted', value: 'accepted' },
        { label: 'Declined', value: 'declined' },
      ],
    },
  ],
}
