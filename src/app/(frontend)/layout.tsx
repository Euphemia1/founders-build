import type { Metadata } from 'next'
import { Open_Sans } from 'next/font/google'
import React from 'react'

import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import './globals.css'

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Founders Build — Build. Share. Learn. Inspire.',
    template: '%s — Founders Build',
  },
  description:
    'Founders Build showcases the founders, developers, and creators building what comes next across Africa — through founder stories, product spotlights, and the Founders Build podcast.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
