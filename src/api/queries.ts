import { useQuery } from '@tanstack/react-query'
import { getCounters, getItems, getTemples } from './mockApi'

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
