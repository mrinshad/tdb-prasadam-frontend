import { useState } from 'react'
import { useTemples } from '../../api/queries'
import { readStorage, writeStorage } from '../../lib/storage'
import { useCart } from '../cart/CartContext'

const STORAGE_KEY = 'prasadam.temple'

/** The cart's temple if it has items, then the remembered temple, then the first one. */
export function useTemple() {
  const templesQuery = useTemples()
  const { cart } = useCart()
  const [savedId, setSavedId] = useState(() => readStorage(STORAGE_KEY))
  const temples = templesQuery.data ?? []
  const byId = (id: string | null) => temples.find((candidate) => candidate.id === id)
  const temple = (cart.lines.length > 0 && byId(cart.templeId)) || byId(savedId) || temples.at(0)

  function selectTemple(templeId: string) {
    setSavedId(templeId)
    writeStorage(STORAGE_KEY, templeId)
  }

  return { templesQuery, temples, temple, selectTemple }
}
