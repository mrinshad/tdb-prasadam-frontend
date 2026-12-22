import { useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { ErrorNotice } from '../components/Notice'
import { useCart } from '../features/cart/CartContext'
import { Catalogue } from '../features/catalogue/Catalogue'
import { OrderGuide } from '../features/catalogue/OrderGuide'
import { TemplePicker } from '../features/catalogue/TemplePicker'
import { useTemple } from '../features/catalogue/useTemple'

export function CataloguePage() {
  const { templesQuery, temples, temple, selectTemple } = useTemple()
  const { count, clearCart } = useCart()
  const [requestedId, setRequestedId] = useState<string | null>(null)
  const requested = temples.find((candidate) => candidate.id === requestedId)

  return (
    <>
      <title>Order prasadam | TDB Prasadam</title>
      <h1 className="text-3xl sm:text-4xl">Order prasadam, collect at the temple</h1>
      <OrderGuide />
      {templesQuery.isError ? (
        <ErrorNotice message={templesQuery.error.message} onRetry={() => templesQuery.refetch()} />
      ) : !temple ? (
        <p role="status">Loading temples…</p>
      ) : (
        <div className="space-y-8">
          <TemplePicker
            temples={temples}
            selectedId={temple.id}
            onSelect={count > 0 ? setRequestedId : selectTemple}
          />
          <Catalogue key={temple.id} temple={temple} />
        </div>
      )}
      {temple && requested && (
        <ConfirmDialog
          title={`Change to ${requested.place}?`}
          confirmLabel="Empty cart and change"
          cancelLabel={`Stay with ${temple.place}`}
          onCancel={() => setRequestedId(null)}
          onConfirm={() => {
            clearCart()
            selectTemple(requested.id)
            setRequestedId(null)
          }}
        >
          Each order is for one temple. Your cart from {temple.place} will be emptied.
        </ConfirmDialog>
      )}
    </>
  )
}
