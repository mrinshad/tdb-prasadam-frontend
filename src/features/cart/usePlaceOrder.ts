import { useMutation, useQueryClient } from '@tanstack/react-query'
import { startTransition, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { createOrder } from '../../api/mockApi'
import { ApiError, type CreateOrderRequest, type Item } from '../../api/types'
import type { CollectionDetails } from '../../lib/validation'
import { priceCart, type Cart } from './cart'
import { useCart } from './CartContext'

const newKey = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`

export function usePlaceOrder() {
  const { cart, clearCart } = useCart()
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const mutation = useMutation({ mutationFn: createOrder })
  // Kept with the cart it was about, so it disappears once the cart is changed.
  const [failure, setFailure] = useState<{ message: string; cart: Cart }>()
  // Refs change at once, so a second click is ignored before React re-renders.
  const submitting = useRef(false)
  const attempt = useRef({ payload: '', key: '' })

  async function placeOrder(details: CollectionDetails, items: Item[]) {
    if (submitting.current) return
    if (priceCart(cart.lines, items).rows.some((row) => row.problem)) {
      setFailure({
        message: 'Some prasadam in your cart needs attention. Fix the items marked in red first.',
        cart,
      })
      return
    }
    submitting.current = true
    setFailure(undefined)

    // An unchanged retry keeps its key, so it can never create a second order.
    const order: Omit<CreateOrderRequest, 'idempotencyKey'> = { ...details, ...cart }
    const payload = JSON.stringify(order)
    if (attempt.current.payload !== payload) attempt.current = { payload, key: newKey() }

    try {
      const placed = await mutation.mutateAsync({ ...order, idempotencyKey: attempt.current.key })
      queryClient.invalidateQueries({ queryKey: ['items', placed.templeId] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      // One update, so the emptied cart is never shown on the way out.
      startTransition(() => {
        navigate('/confirmation', { state: { order: placed }, replace: true })
        clearCart()
      })
    } catch (error) {
      const message = error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      setFailure({ message, cart })
      if (error instanceof ApiError && error.code === 'STOCK_CHANGED') {
        queryClient.invalidateQueries({ queryKey: ['items', cart.templeId] })
      }
    } finally {
      submitting.current = false
    }
  }

  const error = failure?.cart === cart ? failure.message : undefined
  return { placeOrder, pending: mutation.isPending, error }
}
