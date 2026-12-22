import { CircleAlert } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from 'react'
import { useCounters } from '../../api/queries'
import { ErrorNotice } from '../../components/Notice'
import { formatDate, isCalendarDate, todayIst } from '../../lib/dates'
import {
  validateCollectionDetails,
  type CollectionDetails,
  type CollectionErrors,
} from '../../lib/validation'
import { useLanguage } from '../../lib/language'

interface Props {
  templeId: string
  pending: boolean
  /** Why the last attempt did not go through. */
  error?: string
  /** Shown above the submit button. */
  summary: ReactNode
  onSubmit: (details: CollectionDetails) => void
}

export function CollectionForm({ templeId, pending, error, summary, onSubmit }: Props) {
  const { ml, t } = useLanguage()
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
  const control = (name: keyof CollectionDetails) => ({
    id: name,
    name,
    value: details[name],
    required: true,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': `${name}-hint` + (errors[name] ? ` ${name}-error` : ''),
    onChange: (event: { target: { value: string } }) =>
      setDetails({ ...details, [name]: event.target.value }),
  })

  return (
    // The form's two parts are placed by the checkout grid.
    <form ref={form} noValidate onSubmit={handleSubmit} className="contents">
      <div className="space-y-5 lg:col-start-1">
        <Group title="Devotee details">
          <Field name="devoteeName" label="Devotee name" hint="Who the order is for." error={errors.devoteeName}>
            <input
              {...control('devoteeName')}
              type="text"
              autoComplete="name"
              maxLength={80}
              className="field"
            />
          </Field>
          <Field
            name="phone"
            label="Mobile number"
            hint="10 digits. Counter staff use it to find your order."
            error={errors.phone}
          >
            <input
              {...control('phone')}
              type="tel"
              autoComplete="tel-national"
              maxLength={16}
              className="field"
            />
          </Field>
        </Group>
        <Group title="Collection details">
          {countersQuery.isError ? (
            <div className="sm:col-span-2">
              <ErrorNotice
                message={`${t('Collection counters did not load.')} ${t(countersQuery.error.message)}`}
                onRetry={() => countersQuery.refetch()}
              />
            </div>
          ) : (
            <Field
              name="counterId"
              label="Collection counter"
              hint="Where you will pick up your prasadam."
              error={errors.counterId}
            >
              <select
                {...control('counterId')}
                disabled={countersQuery.isPending}
                className="field select-field"
              >
                <option value="">
                  {t(countersQuery.isPending ? 'Loading counters…' : 'Choose a counter')}
                </option>
                {countersQuery.data?.map((counter) => (
                  <option key={counter.id} value={counter.id}>
                    {t(counter.name)}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field
            name="collectionDate"
            label="Collection date"
            hint={
              isCalendarDate(details.collectionDate)
                ? formatDate(details.collectionDate, ml)
                : 'The day you will visit.'
            }
            error={errors.collectionDate}
          >
            <input {...control('collectionDate')} type="date" min={todayIst()} className="field" />
          </Field>
        </Group>
      </div>
      <section
        aria-labelledby="summary-heading"
        className="rounded-2xl bg-stone p-6 sm:p-8 lg:sticky lg:top-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
      >
        <h2 id="summary-heading" className="text-2xl">
          {t('Order summary')}
        </h2>
        {summary}
        {error && !pending && (
          <p role="alert" className="mt-5 flex gap-2.5 rounded-2xl bg-alert-tint p-4 font-semibold text-alert">
            <CircleAlert aria-hidden="true" className="shrink-0" />
            <span>{t(error)} {t('Your cart and details are still here.')}</span>
          </p>
        )}
        <button
          ref={submitButton}
          type="submit"
          disabled={pending}
          className="btn btn-primary mt-5 min-h-14 w-full text-lg disabled:opacity-70"
        >
          {t(pending ? 'Placing your order…' : error ? 'Try again' : 'Place order')}
        </button>
        <p className="mt-4 text-base text-soft">{t('No payment is taken on this website.')}</p>
        <p role="status" className="sr-only">
          {pending && t('Placing your order…')}
        </p>
      </section>
    </form>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useLanguage()
  return (
    <fieldset className="min-w-0 rounded-2xl border border-rule bg-white p-5 sm:p-7">
      <legend className="float-left mb-5 w-full text-2xl font-bold tracking-[-0.03em]">{t(title)}</legend>
      <div className="clear-both grid items-start gap-x-6 gap-y-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

interface FieldProps {
  name: string
  label: string
  hint: string
  error?: string
  children: ReactNode
}

function Field({ name, label, hint, error, children }: FieldProps) {
  const { t } = useLanguage()
  return (
    <div>
      <label htmlFor={name} className="block font-semibold">
        {t(label)}
      </label>
      <p id={`${name}-hint`} className="text-base text-soft">
        {t(hint)}
      </p>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 font-semibold text-alert">
          {t(error)}
        </p>
      )}
    </div>
  )
}
