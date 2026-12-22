import { ArrowLeft, ArrowRight, CircleCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useOrders } from '../api/queries'
import type { Order } from '../api/types'
import { EmptyNotice, ErrorNotice } from '../components/Notice'
import { PageIntro } from '../components/PageIntro'
import { CancelOrderDialog } from '../features/orders/CancelOrderDialog'
import { OrderFilters } from '../features/orders/OrderFilters'
import { OrdersTable } from '../features/orders/OrdersTable'
import { useOrderFilters } from '../features/orders/useOrderFilters'
import { useLanguage } from '../lib/language'

export function OrdersPage() {
  const { ml, t } = useLanguage()
  const filters = useOrderFilters()
  const ordersQuery = useOrders(filters.query)
  const [toCancel, setToCancel] = useState<Order>()
  const [cancelledId, setCancelledId] = useState('')
  const results = useRef<HTMLParagraphElement>(null)
  const { data } = ordersQuery

  // The button that opened the dialog is gone once its order is cancelled.
  useEffect(() => {
    if (cancelledId) results.current?.focus()
  }, [cancelledId])

  return (
    <>
      <title>{`${t('Counter staff orders')} | TDB Prasadam`}</title>
      <PageIntro title={t('Counter orders')}>
        {t('For counter staff. Find an order by mobile number, date or status.')}
      </PageIntro>
      <div className="column mt-8">
        <OrderFilters {...filters} />

      <p ref={results} role="status" tabIndex={-1} className="mt-7 mb-4 text-lg font-semibold outline-none">
        {cancelledId && (
          <span className="mb-4 flex items-center gap-2.5 rounded-2xl bg-leaf-tint px-5 py-3.5 text-leaf">
            <CircleCheck aria-hidden="true" className="shrink-0" />
            <span>{ml ? `${cancelledId} ഓർഡർ റദ്ദാക്കി.` : `Order ${cancelledId} is cancelled.`}</span>
          </span>
        )}
        {ordersQuery.isFetching
          ? t('Loading orders…')
          : data &&
            (ml
              ? `${data.total} ഓർഡറുകൾ കണ്ടെത്തി`
              : `${data.total} ${data.total === 1 ? 'order' : 'orders'} found`)}
      </p>

      {data ? (
        <div className={ordersQuery.isPlaceholderData ? 'opacity-60' : ''}>
          {data.total === 0 ? (
            <EmptyNotice title={t(filters.filtered ? 'No orders match these filters' : 'There are no orders yet')}>
              {filters.filtered && t('Check the number and date, or clear the filters to see every order.')}
            </EmptyNotice>
          ) : (
            <OrdersTable orders={data.orders} onCancel={setToCancel} />
          )}
          {data.pageCount > 1 && (
            <Pagination page={data.page} pageCount={data.pageCount} onChange={filters.setPage} />
          )}
        </div>
      ) : (
        ordersQuery.isError ? (
          <ErrorNotice message={ordersQuery.error.message} onRetry={() => ordersQuery.refetch()} />
        ) : (
          <div aria-hidden="true" className="animate-pulse space-y-3">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-20 rounded-2xl bg-stone" />
            ))}
          </div>
        )
      )}
      </div>

      {toCancel && (
        <CancelOrderDialog
          order={toCancel}
          onClose={() => setToCancel(undefined)}
          onCancelled={(order) => {
            setToCancel(undefined)
            setCancelledId(order.id)
          }}
        />
      )}
    </>
  )
}

interface PaginationProps {
  page: number
  pageCount: number
  onChange: (page: number) => void
}

function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const { ml, t } = useLanguage()
  const step = (label: 'Previous' | 'Next', target: number) => {
    const available = target >= 1 && target <= pageCount
    return (
      <button
        type="button"
        // aria-disabled keeps keyboard focus here on reaching the first or last page.
        aria-disabled={!available}
        className="btn btn-outline aria-disabled:cursor-not-allowed aria-disabled:border-rule aria-disabled:text-soft"
        onClick={() => available && onChange(target)}
      >
        {label === 'Previous' && <ArrowLeft aria-hidden="true" size={20} />}
        {t(label)}
        {label === 'Next' && <ArrowRight aria-hidden="true" size={20} />}
      </button>
    )
  }
  return (
    <nav aria-label={t('Order pages')} className="mt-8 flex flex-wrap items-center justify-between gap-3 sm:justify-center sm:gap-6">
      {step('Previous', page - 1)}
      <span className="font-semibold">
        {ml ? `പേജ് ${page} / ${pageCount}` : `Page ${page} of ${pageCount}`}
      </span>
      {step('Next', page + 1)}
    </nav>
  )
}
