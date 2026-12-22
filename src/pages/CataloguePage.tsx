import { ErrorNotice } from '../components/Notice'
import { Catalogue } from '../features/catalogue/Catalogue'
import { OrderGuide } from '../features/catalogue/OrderGuide'
import { TemplePicker } from '../features/catalogue/TemplePicker'
import { useTemple } from '../features/catalogue/useTemple'

export function CataloguePage() {
  const { templesQuery, temples, temple, selectTemple } = useTemple()

  return (
    <>
      <h1 className="text-3xl sm:text-4xl">Order prasadam, collect at the temple</h1>
      <OrderGuide />
      {templesQuery.isError ? (
        <ErrorNotice message={templesQuery.error.message} onRetry={() => templesQuery.refetch()} />
      ) : !temple ? (
        <p role="status">Loading temples…</p>
      ) : (
        <div className="space-y-8">
          <TemplePicker temples={temples} selectedId={temple.id} onSelect={selectTemple} />
          <Catalogue key={temple.id} temple={temple} />
        </div>
      )}
    </>
  )
}
