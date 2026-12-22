import { Plus } from 'lucide-react'
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router'
import { useItems, useTemples } from '../api/queries'
import { EmptyNotice, ErrorNotice } from '../components/Notice'
import { PageIntro } from '../components/PageIntro'
import { priceCart } from '../features/cart/cart'
import { useCart } from '../features/cart/CartContext'
import { CartLines } from '../features/cart/CartLines'
import { CollectionForm } from '../features/cart/CollectionForm'
import { usePlaceOrder } from '../features/cart/usePlaceOrder'
import { formatRupees } from '../lib/money'
import { useLanguage } from '../lib/language'

/** Cart and details on the left, the order summary beside them on wide screens. */
const grid = 'grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-x-8'

export function CheckoutPage() {
  const { t } = useLanguage()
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
      <title>{`${t('My cart')} | TDB Prasadam`}</title>
      {cart.lines.length === 0 ? (
        <Page headingRef={heading}>
          <EmptyNotice title={t('Your cart is empty')}>
            <p>{t('Choose a temple and add the prasadam you would like to collect.')}</p>
            <Link to="/#temples" className="btn btn-primary mt-6">
              {t('Choose prasadam')}
            </Link>
          </EmptyNotice>
        </Page>
      ) : (
        <Checkout templeId={cart.templeId} headingRef={heading} />
      )}
    </>
  )
}

interface PageProps {
  headingRef: RefObject<HTMLHeadingElement | null>
  intro?: string
  children: ReactNode
}

function Page({ headingRef, intro, children }: PageProps) {
  const { t } = useLanguage()
  return (
    <>
      <PageIntro title={t('Your cart')} headingRef={headingRef}>
        {intro}
      </PageIntro>
      <div className="column mt-8 sm:mt-10">{children}</div>
    </>
  )
}

function Checkout({ templeId, headingRef }: Pick<PageProps, 'headingRef'> & { templeId: string }) {
  const { ml, t } = useLanguage()
  const { cart, count, clearCart } = useCart()
  const templesQuery = useTemples()
  const itemsQuery = useItems(templeId)
  const { placeOrder, pending, error } = usePlaceOrder()
  const temple = templesQuery.data?.find((candidate) => candidate.id === templeId)

  if (templesQuery.data && !temple) {
    return (
      <Page headingRef={headingRef}>
        <EmptyNotice title={t('The temple for this cart is no longer available')}>
          <button type="button" className="btn btn-primary mt-3" onClick={clearCart}>
            {t('Clear cart')}
          </button>
        </EmptyNotice>
      </Page>
    )
  }

  const failed = [templesQuery, itemsQuery].filter((query) => query.isError)
  if (failed.length > 0) {
    return (
      <Page headingRef={headingRef}>
        <ErrorNotice
          message={failed[0].error!.message}
          onRetry={() => failed.forEach((query) => query.refetch())}
        />
      </Page>
    )
  }

  if (!temple || !itemsQuery.data) {
    return (
      <Page headingRef={headingRef}>
        <p role="status" className="font-semibold">
          {t('Loading your cart…')}
        </p>
        <div aria-hidden="true" className={`${grid} mt-5 animate-pulse`}>
          <div className="h-80 rounded-2xl border border-rule" />
          <div className="h-80 rounded-2xl bg-stone" />
        </div>
      </Page>
    )
  }

  return (
    <Page headingRef={headingRef} intro={ml ? `${t(temple.name)}: ഇവിടെ നിന്ന് വാങ്ങാം` : `Collect from ${temple.name}`}>
      <div className={grid}>
        {/* The order is already on its way, so the cart must not change under it. */}
        <section aria-labelledby="cart-heading" inert={pending} className="lg:col-start-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
            <h2 id="cart-heading" className="text-2xl">
              {t('Prasadam')}
            </h2>
            <Link to="/#catalogue" className="btn btn-quiet px-5 max-sm:gap-1.5 max-sm:px-3.5">
              <Plus aria-hidden="true" size={20} />
              {t('Add more prasadam')}
            </Link>
          </div>
          <CartLines items={itemsQuery.data} />
        </section>
        <CollectionForm
          templeId={templeId}
          pending={pending}
          error={error}
          onSubmit={(details) => placeOrder(details, itemsQuery.data)}
          summary={
            <>
              <dl className="mt-5 space-y-2">
                <div className="flex justify-between gap-6">
                  <dt className="text-soft">{t('Temple')}</dt>
                  <dd className="text-right font-medium">{ml ? temple.placeMl : temple.place}</dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-soft">{t('Prasadam')}</dt>
                  <dd className="font-medium">
                    {ml ? `${count} എണ്ണം` : `${count} ${count === 1 ? 'item' : 'items'}`}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 flex items-baseline justify-between border-t border-rule pt-5 text-xl font-bold">
                <span>{t('Total')}</span>
                <span className="text-4xl tracking-tight">
                  {formatRupees(priceCart(cart.lines, itemsQuery.data).total)}
                </span>
              </p>
            </>
          }
        />
      </div>
    </Page>
  )
}
