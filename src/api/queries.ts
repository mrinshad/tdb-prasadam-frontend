import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getCounters, getItems, getOrders, getTemples } from './mockApi'
import type { OrdersQuery } from './types'

export function useTemples() {
  return useQuery({ queryKey: ['temples'], queryFn: getTemples, staleTime: Infinity })
}

/** Keyed by temple, so a slow response for another temple is never shown. */
export function useItems(templeId: string) {
  return useQuery({ queryKey: ['items', templeId], queryFn: () => getItems(templeId) })
}

export function useCounters(templeId: string) {
  return useQuery({
    queryKey: ['counters', templeId],
    queryFn: () => getCounters(templeId),
    staleTime: Infinity,
  })
}

export function useOrders(query: OrdersQuery) {
  return useQuery({
    queryKey: ['orders', query],
    queryFn: () => getOrders(query),
    // Keep the current page on screen while the next one loads.
    placeholderData: keepPreviousData,
  })
}
