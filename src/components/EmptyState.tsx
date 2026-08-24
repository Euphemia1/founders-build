export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="border border-dashed border-ink/40 px-8 py-16 text-center">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-ink/70">{body}</p>
    </div>
  )
}
