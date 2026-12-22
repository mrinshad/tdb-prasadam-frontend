import { useSearchParams } from 'react-router'
import type { OrdersQuery, OrderStatus } from '../../api/types'
import { isCalendarDate } from '../../lib/dates'

export const orderStatuses: OrderStatus[] = ['Confirmed', 'Collected', 'Cancelled']

type FilterName = 'date' | 'status' | 'phone'

/** Filters and page live in the URL, so a refresh or shared link keeps them. */
export function useOrderFilters() {
  const [params, setParams] = useSearchParams()
  const date = params.get('date') ?? ''
  const query: OrdersQuery = {
    collectionDate: isCalendarDate(date) ? date : undefined,
    status: orderStatuses.find((status) => status === params.get('status')),
    phone: params.get('phone') ?? undefined,
    page: Math.max(1, Math.trunc(Number(params.get('page'))) || 1),
  }

  function setFilter(name: FilterName, value: string) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        if (value) next.set(name, value)
        else next.delete(name)
        next.delete('page')
        return next
      },
      { replace: true },
    )
  }

  function setPage(page: number) {
    setParams((current) => {
      const next = new URLSearchParams(current)
      next.set('page', String(page))
      return next
    })
  }

  return {
    query,
    filtered: Boolean(query.collectionDate || query.status || query.phone),
    setFilter,
    setPage,
    clearFilters: () => setParams({}, { replace: true }),
  }
}
