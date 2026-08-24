import type { Metadata } from 'next'

import { Container } from '@/components/Container'
import { submitBuild } from './actions'

export const metadata: Metadata = {
  title: 'Submit Your Build',
  description: 'Submit your startup, product, project, or idea to be featured on Founders Build.',
}

type Args = {
  searchParams: Promise<{ success?: string; error?: string }>
}

export default async function SubmitPage({ searchParams }: Args) {
  const { success, error } = await searchParams

  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">Get Featured</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">Submit Your Build</h1>
        <p className="mt-4 text-ink/70">
          Building something? Tell us about it. We&apos;re looking for founders, products, and
          stories to feature across the site and the podcast.
        </p>

        {success ? (
          <div className="mt-10 border-2 border-ink p-8">
            <h2 className="text-xl font-bold">Thanks — we&apos;ve got it.</h2>
            <p className="mt-2 text-ink/70">
              Your submission has been received. We review every submission and will reach out
              if it&apos;s a fit.
            </p>
          </div>
        ) : (
          <form action={submitBuild} className="mt-10 space-y-6 border-t border-ink pt-10">
            {error && (
              <p className="border-2 border-brand px-4 py-3 text-sm font-semibold text-brand">
                Please fill in your name, email, build name, and description.
              </p>
            )}
            <div>
              <label htmlFor="name" className="block text-sm font-bold uppercase tracking-wide">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="mt-2 w-full border-2 border-ink px-4 py-3 focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-bold uppercase tracking-wide">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full border-2 border-ink px-4 py-3 focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="buildName" className="block text-sm font-bold uppercase tracking-wide">
                Build / project name
              </label>
              <input
                id="buildName"
                name="buildName"
                type="text"
                required
                className="mt-2 w-full border-2 border-ink px-4 py-3 focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="link" className="block text-sm font-bold uppercase tracking-wide">
                Link (website, GitHub, demo)
              </label>
              <input
                id="link"
                name="link"
                type="url"
                placeholder="https://"
                className="mt-2 w-full border-2 border-ink px-4 py-3 focus:border-brand focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-bold uppercase tracking-wide">
                Tell us about what you built
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                className="mt-2 w-full border-2 border-ink px-4 py-3 focus:border-brand focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="border-2 border-ink bg-ink px-6 py-3 text-sm font-bold uppercase tracking-wide text-paper hover:border-brand hover:bg-brand"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </Container>
  )
}
