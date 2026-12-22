import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useItems, useTemples } from '../api/queries'
import { EmptyNotice, ErrorNotice } from '../components/Notice'
import { useCart } from '../features/cart/CartContext'
import { CartLines } from '../features/cart/CartLines'
import { CollectionForm } from '../features/cart/CollectionForm'
import { usePlaceOrder } from '../features/cart/usePlaceOrder'

export function CheckoutPage() {
  const { cart } = useCart()
  const heading = useRef<HTMLHeadingElement>(null)
  const lineCount = cart.lines.length
  const previousLineCount = useRef(lineCount)

  // A removed line takes the focused button with it, so give focus a stable place.
  useEffect(() => {
    if (lineCount < previousLineCount.current) heading.current?.focus()
    previousLineCount.current = lineCount
  }, [lineCount])

  return (
    <>
      <title>My cart | TDB Prasadam</title>
      <h1 ref={heading} tabIndex={-1} className="text-3xl outline-none sm:text-4xl">
        Your cart
      </h1>
      {cart.lines.length === 0 ? <EmptyCart /> : <Checkout templeId={cart.templeId} />}
    </>
  )
}

function EmptyCart() {
  return (
    <div className="mt-6">
      <EmptyNotice title="Your cart is empty">
        <Link to="/" className="btn btn-primary mt-2">
          Choose prasadam
        </Link>
      </EmptyNotice>
    </div>
  )
}

function Checkout({ templeId }: { templeId: string }) {
  const { clearCart } = useCart()
  const templesQuery = useTemples()
  const itemsQuery = useItems(templeId)
  const { placeOrder, pending, error } = usePlaceOrder()
  const temple = templesQuery.data?.find((candidate) => candidate.id === templeId)

  if (templesQuery.data && !temple) {
    return (
      <div className="mt-6">
        <EmptyNotice title="The temple for this cart is no longer available">
          <button type="button" className="btn btn-primary mt-2" onClick={clearCart}>
            Clear cart
          </button>
        </EmptyNotice>
      </div>
    )
  }

  const failed = [templesQuery, itemsQuery].filter((query) => query.isError)
  if (failed.length > 0) {
    return (
      <div className="mt-6">
        <ErrorNotice
          message={failed[0].error!.message}
          onRetry={() => failed.forEach((query) => query.refetch())}
        />
      </div>
    )
  }

  if (!temple || !itemsQuery.data) {
    return (
      <p role="status" className="mt-6">
        Loading your cart…
      </p>
    )
  }

  return (
    <>
      <p className="mt-1 text-soft">Collect from {temple.name}</p>
      <div className="mt-6 grid gap-x-14 gap-y-10 lg:grid-cols-[3fr_2fr]">
        {/* The order is already on its way, so the cart must not change under it. */}
        <section aria-labelledby="cart-heading" inert={pending}>
          <h2 id="cart-heading" className="mb-3 text-2xl">
            Prasadam
          </h2>
          <CartLines items={itemsQuery.data} />
          <Link to="/" className="btn btn-secondary mt-4">
            Add more prasadam
          </Link>
        </section>
        <section aria-labelledby="details-heading">
          <h2 id="details-heading" className="mb-3 text-2xl">
            Collection details
          </h2>
          <CollectionForm
            templeId={templeId}
            pending={pending}
            error={error}
            onSubmit={(details) => placeOrder(details, itemsQuery.data)}
          />
        </section>
      </div>
    </>
  )
}
