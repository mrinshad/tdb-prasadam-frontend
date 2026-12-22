import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { TempleRoof } from './TempleRoof'

/** An error message with a recovery action. */
export function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) {
  function retry() {
    // This notice disappears while loading, so keep keyboard focus on the page content.
    document.getElementById('main')?.focus({ preventScroll: true })
    onRetry()
  }

  return (
    <div role="alert" className="flex gap-4 rounded-2xl bg-alert-tint p-5 sm:p-6">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-alert" />
      <div>
        <p className="font-semibold">{message}</p>
        <button type="button" className="btn btn-primary mt-4" onClick={retry}>
          Try again
        </button>
      </div>
    </div>
  )
}

export function EmptyNotice({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl bg-sandal px-5 py-14 text-center">
      <TempleRoof className="h-16 w-auto text-brass" />
      <p className="mt-5 font-display text-2xl font-semibold">{title}</p>
      {children && <div className="mt-2 text-soft">{children}</div>}
    </div>
  )
}
