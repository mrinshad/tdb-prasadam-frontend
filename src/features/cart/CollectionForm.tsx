import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { useCounters } from '../../api/queries'
import { ErrorNotice } from '../../components/Notice'
import { todayIst } from '../../lib/dates'
import {
  validateCollectionDetails,
  type CollectionDetails,
  type CollectionErrors,
} from '../../lib/validation'

interface Props {
  templeId: string
  pending: boolean
  /** Why the last attempt did not go through. */
  error?: string
  onSubmit: (details: CollectionDetails) => void
}

export function CollectionForm({ templeId, pending, error, onSubmit }: Props) {
  const countersQuery = useCounters(templeId)
  const form = useRef<HTMLFormElement>(null)
  const submitButton = useRef<HTMLButtonElement>(null)
  const [details, setDetails] = useState<CollectionDetails>(() => ({
    devoteeName: '',
    phone: '',
    counterId: '',
    collectionDate: todayIst(),
  }))
  const [checked, setChecked] = useState(false)
  // Messages appear after the first attempt, then update as the devotee types.
  const errors: CollectionErrors = checked ? validateCollectionDetails(details) : {}

  // Disabling the button while pending drops its focus; put it back for the retry.
  useEffect(() => {
    if (error && !pending) submitButton.current?.focus()
  }, [error, pending])

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setChecked(true)
    const [firstInvalid] = Object.keys(validateCollectionDetails(details))
    if (firstInvalid) form.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
    else onSubmit(details)
  }

  /** Props shared by every control, tying it to its label, hint and error. */
  const control = (name: keyof CollectionDetails, hasHint = false) => ({
    id: name,
    name,
    value: details[name],
    required: true,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby':
      [hasHint && `${name}-hint`, errors[name] && `${name}-error`].filter(Boolean).join(' ') ||
      undefined,
    onChange: (event: { target: { value: string } }) =>
      setDetails({ ...details, [name]: event.target.value }),
    className: 'field aria-invalid:border-2 aria-invalid:border-laterite',
  })

  return (
    <form ref={form} noValidate onSubmit={handleSubmit} className="space-y-5">
      <Field name="devoteeName" label="Devotee name" error={errors.devoteeName}>
        <input {...control('devoteeName')} type="text" autoComplete="name" maxLength={80} />
      </Field>
      <Field
        name="phone"
        label="Mobile number"
        hint="10 digits. Counter staff use it to find your order."
        error={errors.phone}
      >
        <input {...control('phone', true)} type="tel" autoComplete="tel-national" maxLength={16} />
      </Field>
      {countersQuery.isError ? (
        <ErrorNotice
          message={`Collection counters did not load. ${countersQuery.error.message}`}
          onRetry={() => countersQuery.refetch()}
        />
      ) : (
        <Field name="counterId" label="Collection counter" error={errors.counterId}>
          <select {...control('counterId')} disabled={countersQuery.isPending}>
            <option value="">{countersQuery.isPending ? 'Loading counters…' : 'Choose a counter'}</option>
            {countersQuery.data?.map((counter) => (
              <option key={counter.id} value={counter.id}>
                {counter.name}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field name="collectionDate" label="Collection date" error={errors.collectionDate}>
        <input {...control('collectionDate')} type="date" min={todayIst()} />
      </Field>
      {error && !pending && (
        <p role="alert" className="rounded-sm border border-laterite bg-laterite-tint p-4 font-semibold text-laterite">
          {error} Your cart and details are still here.
        </p>
      )}
      <button
        ref={submitButton}
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full text-xl disabled:opacity-70"
      >
        {pending ? 'Placing your order…' : error ? 'Try again' : 'Place order'}
      </button>
      <p role="status" className="sr-only">
        {pending && 'Placing your order'}
      </p>
    </form>
  )
}

interface FieldProps {
  name: string
  label: string
  hint?: string
  error?: string
  children: ReactNode
}

function Field({ name, label, hint, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="mb-1 text-base text-soft">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 font-semibold text-laterite">
          {error}
        </p>
      )}
    </div>
  )
}
