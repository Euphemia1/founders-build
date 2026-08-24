'use server'

import { redirect } from 'next/navigation'

import { getPayloadClient } from '@/lib/payload'

export async function submitBuild(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const buildName = String(formData.get('buildName') ?? '').trim()
  const link = String(formData.get('link') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim()

  if (!name || !email || !buildName || !description) {
    redirect('/submit?error=missing-fields')
  }

  const payload = await getPayloadClient()

  await payload.create({
    collection: 'submissions',
    data: {
      name,
      email,
      buildName,
      link: link || undefined,
      description,
    },
  })

  redirect('/submit?success=1')
}
