type LogoProps = {
  className?: string
  mark?: boolean
  wordmarkColor?: string
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M50 4c19 0 30 12 30 28 0 11-5 19-13 24l6 20-22-12c-1 0-1 0-1 0-19 0-30-12-30-28S31 4 50 4z"
        stroke="currentColor"
        strokeWidth="7"
      />
      <rect x="41" y="20" width="18" height="26" rx="0" fill="currentColor" />
      <path
        d="M32 40c0 10 8 18 18 18s18-8 18-18"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="square"
      />
      <line x1="50" y1="58" x2="50" y2="66" stroke="currentColor" strokeWidth="6" />
    </svg>
  )
}

export function Logo({ className, mark = true, wordmarkColor = 'currentColor' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      {mark && <LogoMark className="h-8 w-8 shrink-0 text-brand" />}
      <span
        className="font-bold uppercase tracking-tight leading-none text-lg"
        style={{ color: wordmarkColor }}
      >
        Founders<br />Build
      </span>
    </span>
  )
}
