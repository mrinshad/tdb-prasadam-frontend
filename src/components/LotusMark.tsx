/** The brand mark: three lotus petals around a lamp flame. Original drawing. */
export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 34C9 34 3 27 2 17c8 0 15 5 18 17Z" className="fill-rose" />
      <path d="M20 34c11 0 17-7 18-17-8 0-15 5-18 17Z" className="fill-lotus-deep" />
      <path d="M20 5c7 7 9 13 9 18 0 6-4 10-9 11-5-1-9-5-9-11 0-5 2-11 9-18Z" className="fill-lotus" />
      <path d="M20 18c2.500 3 3.500 5 3.500 7a3.500 3.500 0 0 1-7 0c0-2 1-4 3.500-7Z" className="fill-marigold" />
    </svg>
  )
}

export function Brand() {
  return (
    <span className="flex items-center gap-2.5">
      <LotusMark className="size-10 shrink-0" />
      <span className="text-xl font-bold tracking-tight whitespace-nowrap sm:text-[1.375rem]">
        TDB Prasadam
      </span>
    </span>
  )
}
