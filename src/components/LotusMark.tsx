/** One lotus petal, 100 × 120. It is the middle of the mark and the shape behind the hero dish. */
export const petal =
  'M50 0C73 19 92 44 92 72c0 28-19 46-42 48C27 118 8 100 8 72 8 44 27 19 50 0Z'

/** The brand mark: three lotus petals. Original drawing. */
export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 32" className={`fill-lotus ${className}`} aria-hidden="true">
      <path d="M12.5 28.5C5.5 26.5 1 20 1 11c5 .4 8.7 2.2 11.2 5-1 4.5-1 8.7.3 12.5Z" />
      <path d="M27.5 28.5C34.5 26.5 39 20 39 11c-5 .4-8.7 2.2-11.2 5 1 4.5 1 8.7-.3 12.5Z" />
      <path d={petal} transform="translate(8.75 1.5) scale(.225 .25)" />
    </svg>
  )
}

export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <LotusMark className="h-7 w-9 shrink-0" />
      <span className="text-xl font-bold tracking-tight whitespace-nowrap">TDB Prasadam</span>
    </span>
  )
}
