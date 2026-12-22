import type { ReactNode } from 'react'

/** An error message with a recovery action. */
export function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) {
  function retry() {
    // This notice disappears while loading, so keep keyboard focus on the page content.
    document.getElementById('main')?.focus({ preventScroll: true })
    onRetry()
  }

  return (
    <div role="alert" className="rounded-sm border border-laterite bg-laterite-tint p-5">
      <p className="font-semibold text-laterite">{message}</p>
      <button type="button" className="btn btn-primary mt-4" onClick={retry}>
        Try again
      </button>
    </div>
  )
}

export function EmptyNotice({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-y border-rule py-10 text-center">
      <p className="text-xl font-semibold">{title}</p>
      {children && <div className="mt-2 text-soft">{children}</div>}
    </div>
  )
}
