import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { cancelOrder } from '../../api/mockApi'
import { ApiError, type Order, type OrdersPage } from '../../api/types'
import { ConfirmDialog } from '../../components/ConfirmDialog'
import { useLanguage } from '../../lib/language'

interface Props {
  order: Order
  onClose: () => void
  onCancelled: (order: Order) => void
}

export function CancelOrderDialog({ order, onClose, onCancelled }: Props) {
  const { ml, t } = useLanguage()
  const queryClient = useQueryClient()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string>()

  async function confirm() {
    setPending(true)
    setError(undefined)
    try {
      const cancelled = await cancelOrder(order.id)
      // Show the new status at once; the refetch then settles filters and pages.
      queryClient.setQueriesData<OrdersPage>({ queryKey: ['orders'] }, (page) =>
        page && {
          ...page,
          orders: page.orders.map((row) => (row.id === cancelled.id ? cancelled : row)),
        },
      )
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      queryClient.invalidateQueries({ queryKey: ['items', cancelled.templeId] })
      onCancelled(cancelled)
    } catch (failure) {
      setError(failure instanceof ApiError ? failure.message : 'Something went wrong. Please try again.')
      setPending(false)
    }
  }

  return (
    <ConfirmDialog
      title={ml ? `${order.id} ഓർഡർ റദ്ദാക്കണോ?` : `Cancel order ${order.id}?`}
      confirmLabel={t(pending ? 'Cancelling…' : error ? 'Try again' : 'Yes, cancel order')}
      cancelLabel={t('Keep order')}
      pending={pending}
      error={error && t(error)}
      onConfirm={confirm}
      onCancel={onClose}
    >
      {ml
        ? `${order.devoteeName} എന്ന പേരിലുള്ള ഓർഡറാണിത്. പ്രസാദം സ്റ്റോക്കിലേക്ക് തിരികെ ചേർക്കും. റദ്ദാക്കിയാൽ തിരിച്ചെടുക്കാനാകില്ല.`
        : `This order is for ${order.devoteeName}. The prasadam goes back into stock, and this cannot be undone.`}
    </ConfirmDialog>
  )
}
