import { useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { ErrorNotice } from '../components/Notice'
import { useCart } from '../features/cart/CartContext'
import { Catalogue } from '../features/catalogue/Catalogue'
import { Hero } from '../features/catalogue/Hero'
import { OrderGuide } from '../features/catalogue/OrderGuide'
import { LoadingTemples, TemplePicker } from '../features/catalogue/TemplePicker'
import { useTemple } from '../features/catalogue/useTemple'
import { useLanguage } from '../lib/language'

export function CataloguePage() {
  const { ml, t } = useLanguage()
  const { templesQuery, temples, temple, selectTemple } = useTemple()
  const { count, clearCart } = useCart()
  const [requestedId, setRequestedId] = useState<string | null>(null)
  const requested = temples.find((candidate) => candidate.id === requestedId)

  return (
    <>
      <title>{`${t('Order prasadam')} | TDB Prasadam`}</title>
      <Hero />
      <div className="column mt-14 space-y-16 sm:mt-20 sm:space-y-24">
        <div id="temples" tabIndex={-1} className="scroll-mt-8 outline-none">
          {templesQuery.isError ? (
            <ErrorNotice message={templesQuery.error.message} onRetry={() => templesQuery.refetch()} />
          ) : !temple ? (
            <LoadingTemples />
          ) : (
            <TemplePicker
              temples={temples}
              selectedId={temple.id}
              onSelect={count > 0 ? setRequestedId : selectTemple}
            />
          )}
        </div>
        {temple && <Catalogue key={temple.id} temple={temple} />}
        <OrderGuide />
      </div>
      {temple && requested && (
        <ConfirmDialog
          title={ml ? `${requested.placeMl} തിരഞ്ഞെടുക്കണോ?` : `Change to ${requested.place}?`}
          confirmLabel={t('Empty cart and change')}
          cancelLabel={ml ? `${temple.placeMl} തന്നെ മതി` : `Stay with ${temple.place}`}
          onCancel={() => setRequestedId(null)}
          onConfirm={() => {
            clearCart()
            selectTemple(requested.id)
            setRequestedId(null)
          }}
        >
          {ml
            ? `ഒരു ഓർഡറിൽ ഒരു ക്ഷേത്രം മാത്രം. ${temple.placeMl} കാർട്ട് ഒഴിയും.`
            : `Each order is for one temple. Your cart from ${temple.place} will be emptied.`}
        </ConfirmDialog>
      )}
    </>
  )
}
