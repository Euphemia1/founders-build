import Link from 'next/link'

export function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel,
}: {
  eyebrow?: string
  title: string
  href?: string
  linkLabel?: string
}) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-ink pb-4">
      <div>
        {eyebrow && (
          <p className="text-xs font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
        )}
        <h2 className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="whitespace-nowrap text-sm font-semibold uppercase tracking-wide text-ink hover:text-brand"
        >
          {linkLabel ?? 'View all →'}
        </Link>
      )}
    </div>
  )
}
