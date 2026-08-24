import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'
import { RichText as ConvertRichText } from '@payloadcms/richtext-lexical/react'

export function RichText({
  data,
  className,
}: {
  data: DefaultTypedEditorState | null | undefined
  className?: string
}) {
  if (!data) return null

  return <ConvertRichText data={data} className={`payload-richtext ${className ?? ''}`} />
}
