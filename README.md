# Founders Build

A media platform for the founders, developers, and creators building what comes next across
Africa — founder profiles, product spotlights, written stories, and the Founders Build
Podcast. Built with Next.js and Payload CMS, so editors manage everything (founders, builds,
stories/news, podcast episodes, media, and build submissions) from a dashboard at `/admin`,
without needing a code change.

## Stack

- **Next.js 16** (App Router) + **TypeScript** — public site
- **Payload CMS 3** — content collections, auth, media library, admin dashboard (mounted at `/admin`)
- **PostgreSQL** — database
- **Tailwind CSS v4** — styling, using the Founders Build brand colors and Open Sans

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up Postgres and environment variables**

   Copy `.env.example` to `.env` and fill in a real Postgres connection string and a long
   random secret:

   ```bash
   cp .env.example .env
   ```

   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/founders_build
   PAYLOAD_SECRET=some-long-random-string
   ```

   Any Postgres provider works (local Postgres, Neon, Supabase, Railway, etc).

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   Payload will create the necessary database tables automatically on first run.

4. **Create your first admin user**

   Visit [http://localhost:3000/admin](http://localhost:3000/admin) — Payload will prompt you
   to create the first admin account. From there you can manage:

   - **Founders** — profiles of entrepreneurs, developers, and creators
   - **Builds** — products, startups, and projects
   - **Stories** — written stories / blog / news (draft & publish workflow)
   - **Podcast Episodes** — episodes with embed links (Spotify/YouTube) or audio uploads
   - **Submissions** — incoming "Submit Your Build" form entries
   - **Media** — uploaded images and audio, with automatic image resizing

5. **(Optional) Seed placeholder content**

   To populate the site with a handful of realistic founders, builds, and podcast episodes for
   local development:

   ```bash
   npm run seed
   ```

## Content model notes

- **Stories** and **Podcast Episodes** use Payload's draft/publish workflow — content stays
  hidden from the public site until an editor publishes it from the admin dashboard.
- **Submissions** are write-open (anyone can submit via `/submit`) but only readable by logged-in
  editors/admins in the dashboard.
- Image uploads are resized automatically into `thumbnail`, `card`, and `hero` sizes.

## Useful scripts

| Command                  | Description                                  |
| ------------------------- | --------------------------------------------- |
| `npm run dev`             | Start the dev server                          |
| `npm run build`           | Production build                              |
| `npm run start`           | Start the production server                   |
| `npm run generate:types`  | Regenerate `src/payload-types.ts` from the config |
| `npm run seed`            | Insert sample founders/builds/episodes        |
