import { useEffect, useId, useRef, type ReactNode } from 'react'

interface Props {
  title: string
  children: ReactNode
  confirmLabel: string
  cancelLabel: string
  /** While true, neither button nor Escape does anything. */
  pending?: boolean
  error?: string
  onConfirm: () => void
  onCancel: () => void
}

/** Render it to open it. The native dialog traps focus, handles Escape and restores focus. */
export function ConfirmDialog(props: Props) {
  const { title, children, confirmLabel, cancelLabel, pending = false, error, onConfirm, onCancel } = props
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-body`}
      onCancel={(event) => {
        event.preventDefault()
        if (!pending) onCancel()
      }}
      className="m-auto w-[min(30rem,calc(100%-2rem))] rounded-sm border-t-8 border-brass-light bg-cloth p-6 text-ink backdrop:bg-ink/60"
    >
      <h2 id={`${id}-title`} className="text-2xl">
        {title}
      </h2>
      <div id={`${id}-body`} className="mt-2">
        {children}
      </div>
      {error && (
        <p role="alert" className="mt-3 font-semibold text-laterite">
          {error}
        </p>
      )}
      {/* The safe choice comes first, so the dialog opens with focus on it. */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          aria-disabled={pending}
          className="btn btn-secondary aria-disabled:opacity-70"
          onClick={() => !pending && onCancel()}
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          aria-disabled={pending}
          className="btn btn-primary aria-disabled:opacity-70"
          onClick={() => !pending && onConfirm()}
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  )
}
