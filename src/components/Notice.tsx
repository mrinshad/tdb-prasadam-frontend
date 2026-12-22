import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { LotusMark } from './LotusMark'
import { useLanguage } from '../lib/language'

/** An error message with a recovery action. */
export function ErrorNotice({ message, onRetry }: { message: string; onRetry: () => void }) {
  const { t } = useLanguage()
  function retry() {
    // This notice disappears while loading, so keep keyboard focus on the page content.
    document.getElementById('main')?.focus({ preventScroll: true })
    onRetry()
  }

  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-2xl bg-alert-tint p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="flex gap-3 font-semibold text-alert">
        <CircleAlert aria-hidden="true" className="shrink-0" />
        <span>{t(message)}</span>
      </p>
      <button type="button" className="btn btn-primary shrink-0" onClick={retry}>
        {t('Try again')}
      </button>
    </div>
  )
}

export function EmptyNotice({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-stone px-6 py-14 text-center">
      <LotusMark className="h-9 w-11" />
      <p className="mt-4 text-2xl font-bold tracking-tight">{title}</p>
      {children && <div className="mt-2 text-soft">{children}</div>}
    </div>
  )
}
