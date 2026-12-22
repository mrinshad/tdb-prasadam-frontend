import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { getTemples } from '../../api/mockApi'
import { readStorage, writeStorage } from '../../lib/storage'

const STORAGE_KEY = 'prasadam.temple'

/** The remembered temple, or the first one on a first visit. */
export function useTemple() {
  const templesQuery = useQuery({ queryKey: ['temples'], queryFn: getTemples, staleTime: Infinity })
  const [savedId, setSavedId] = useState(() => readStorage(STORAGE_KEY))
  const temples = templesQuery.data ?? []
  const temple = temples.find((candidate) => candidate.id === savedId) ?? temples.at(0)

  function selectTemple(templeId: string) {
    setSavedId(templeId)
    writeStorage(STORAGE_KEY, templeId)
  }

  return { templesQuery, temples, temple, selectTemple }
}
