import { Search } from 'lucide-react'
import type { SubmitEvent } from 'react'
import { orderStatuses, type useOrderFilters } from './useOrderFilters'
import { useLanguage } from '../../lib/language'

const label = 'mb-1.5 block font-semibold'

export function OrderFilters({ query, filtered, setFilter, clearFilters }: ReturnType<typeof useOrderFilters>) {
  const { t } = useLanguage()
  function searchPhone(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setFilter('phone', String(new FormData(event.currentTarget).get('phone')).trim())
  }

  return (
    <section
      aria-label={t('Find orders')}
      className="grid items-end gap-4 rounded-2xl border border-rule bg-white p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-[2fr_1fr_1fr_auto]"
    >
      <form onSubmit={searchPhone}>
        <label htmlFor="phone-search" className={label}>
          {t('Mobile number')}
        </label>
        <div className="flex gap-2">
          {/* The key resets the box when filters are cleared or the URL changes. */}
          <input
            key={query.phone}
            id="phone-search"
            name="phone"
            type="search"
            inputMode="tel"
            autoComplete="off"
            defaultValue={query.phone}
            placeholder={t('All or part of it')}
            className="field min-w-0"
          />
          <button type="submit" className="btn btn-primary min-h-13 px-5">
            <Search aria-hidden="true" size={20} className="max-sm:hidden" />
            {t('Search')}
          </button>
        </div>
      </form>
      <div>
        <label htmlFor="date-filter" className={label}>
          {t('Collection date')}
        </label>
        <input
          id="date-filter"
          type="date"
          value={query.collectionDate ?? ''}
          onChange={(event) => setFilter('date', event.target.value)}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="status-filter" className={label}>
          {t('Status')}
        </label>
        <select
          id="status-filter"
          value={query.status ?? ''}
          onChange={(event) => setFilter('status', event.target.value)}
          className="field select-field"
        >
          <option value="">{t('All statuses')}</option>
          {orderStatuses.map((status) => (
            <option key={status} value={status}>
              {t(status)}
            </option>
          ))}
        </select>
      </div>
      <button
        type="button"
        aria-disabled={!filtered}
        onClick={clearFilters}
        className="btn btn-outline min-h-13 aria-disabled:cursor-not-allowed aria-disabled:border-rule aria-disabled:text-soft"
      >
        {t('Clear filters')}
      </button>
    </section>
  )
}
