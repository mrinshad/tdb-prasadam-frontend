import { useEffect, useRef, useState } from 'react'
import { useOrders } from '../api/queries'
import type { Order } from '../api/types'
import { EmptyNotice, ErrorNotice } from '../components/Notice'
import { CancelOrderDialog } from '../features/orders/CancelOrderDialog'
import { OrderFilters } from '../features/orders/OrderFilters'
import { OrdersTable } from '../features/orders/OrdersTable'
import { useOrderFilters } from '../features/orders/useOrderFilters'

export function OrdersPage() {
  const filters = useOrderFilters()
  const ordersQuery = useOrders(filters.query)
  const [toCancel, setToCancel] = useState<Order>()
  const [message, setMessage] = useState('')
  const results = useRef<HTMLParagraphElement>(null)
  const { data } = ordersQuery

  // The button that opened the dialog is gone once its order is cancelled.
  useEffect(() => {
    if (message) results.current?.focus()
  }, [message])

  return (
    <div className="wrap pt-6 sm:pt-10">
      <title>Counter staff orders | TDB Prasadam</title>
      <h1 className="text-4xl sm:text-5xl">Counter staff: orders</h1>
      <OrderFilters {...filters} />

      <p ref={results} role="status" tabIndex={-1} className="mt-5 font-semibold outline-none">
        {message && <span className="block text-leaf">{message}</span>}
        {ordersQuery.isFetching
          ? 'Loading orders…'
          : data && `${data.total} ${data.total === 1 ? 'order' : 'orders'} found`}
      </p>

      {data ? (
        <div className={ordersQuery.isPlaceholderData ? 'opacity-60' : ''}>
          {data.total === 0 ? (
            <EmptyNotice title={filters.filtered ? 'No orders match these filters' : 'There are no orders yet'}>
              {filters.filtered && 'Check the number and date, or clear the filters to see every order.'}
            </EmptyNotice>
          ) : (
            <OrdersTable orders={data.orders} onCancel={setToCancel} />
          )}
          {data.pageCount > 1 && (
            <Pagination page={data.page} pageCount={data.pageCount} onChange={filters.setPage} />
          )}
        </div>
      ) : (
        ordersQuery.isError && (
          <div className="mt-4">
            <ErrorNotice message={ordersQuery.error.message} onRetry={() => ordersQuery.refetch()} />
          </div>
        )
      )}

      {toCancel && (
        <CancelOrderDialog
          order={toCancel}
          onClose={() => setToCancel(undefined)}
          onCancelled={(order) => {
            setToCancel(undefined)
            setMessage(`Order ${order.id} is cancelled.`)
          }}
        />
      )}
    </div>
  )
}

interface PaginationProps {
  page: number
  pageCount: number
  onChange: (page: number) => void
}

function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const step = (label: string, target: number) => {
    const available = target >= 1 && target <= pageCount
    return (
      <button
        type="button"
        // aria-disabled keeps keyboard focus here on reaching the first or last page.
        aria-disabled={!available}
        className="btn btn-secondary aria-disabled:cursor-not-allowed aria-disabled:text-soft aria-disabled:shadow-rule"
        onClick={() => available && onChange(target)}
      >
        {label}
      </button>
    )
  }
  return (
    <nav aria-label="Order pages" className="mt-6 flex items-center justify-between gap-3 sm:justify-center sm:gap-6">
      {step('Previous', page - 1)}
      <span className="font-semibold tabular-nums">
        Page {page} of {pageCount}
      </span>
      {step('Next', page + 1)}
    </nav>
  )
}
