/** Steep gabled roof with three finials, after Kerala temple architecture. Original drawing. */
export function TempleRoof({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20 8h24v2H20zM22 8c-1.500-2-1-3.500 0-6 1 2.500 1.500 4 0 6Zm10 0c-2-2.500-1.300-4.500 0-8 1.300 3.500 2 5.500 0 8Zm10 0c-1.500-2-1-3.500 0-6 1 2.500 1.500 4 0 6Z" />
      <path d="M21 11h22l9 11H12Zm11 1.500L23.500 21h17Z" fillRule="evenodd" />
      <path d="M31.300 14.500h1.400V20h-1.400zM28.300 17.500h1.400V20h-1.400zM34.300 17.500h1.400V20h-1.400z" />
      <path d="M17 23.500h30v3H17z" />
      <path d="M15 28h34l14 11H1Z" />
      <path d="M7 41h3v7H7zM17 41h3v7h-3zM44 41h3v7h-3zM54 41h3v7h-3zM26 41h12v7H26z" />
    </svg>
  )
}
