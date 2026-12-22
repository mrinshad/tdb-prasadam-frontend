import type { ReactNode } from 'react'
import type { Order, OrderStatus } from '../../api/types'
import { formatShortDate } from '../../lib/dates'
import { formatRupees } from '../../lib/money'
import { useLanguage } from '../../lib/language'

const statusColour: Record<OrderStatus, string> = {
  Confirmed: 'bg-leaf-tint text-leaf',
  Collected: 'bg-stone text-soft',
  Cancelled: 'bg-alert-tint text-alert',
}

const columns = ['Order', 'Collection date', 'Devotee', 'Temple', 'Prasadam', 'Total', 'Status', 'Action']

/**
 * A table on wide screens and stacked records on narrow ones. The explicit
 * roles keep table semantics where CSS changes the display of its elements.
 */
export function OrdersTable({ orders, onCancel }: { orders: Order[]; onCancel: (order: Order) => void }) {
  const { ml, t } = useLanguage()
  return (
    <table role="table" aria-label={t('Orders')} className="w-full text-left text-base max-xl:block">
      <thead role="rowgroup" className="max-xl:sr-only">
        <tr role="row" className="bg-stone">
          {columns.map((column) => (
            <th key={column} role="columnheader" scope="col" className="py-4 pr-4 font-semibold first:rounded-l-2xl first:pl-5 last:rounded-r-2xl">
              {t(column)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-xl:grid max-xl:gap-4 md:max-xl:grid-cols-2">
        {orders.map((order) => (
          <tr key={order.id} role="row" className="align-top max-xl:flex max-xl:flex-col max-xl:rounded-2xl max-xl:border max-xl:border-rule max-xl:bg-white max-xl:p-5 xl:border-b xl:border-rule xl:hover:bg-stone/50">
            <Cell label="Order">
              <strong className="text-lg whitespace-nowrap">{order.id}</strong>
            </Cell>
            <Cell label="Collection date">
              <span className="whitespace-nowrap">{formatShortDate(order.collectionDate, ml)}</span>
            </Cell>
            <Cell label="Devotee">
              {order.devoteeName}
              <br />
              <span>{order.phone}</span>
            </Cell>
            <Cell label="Temple">{t(order.templeName)}</Cell>
            <Cell label="Prasadam">
              <ul>
                {order.lines.map((line) => (
                  <li key={line.itemId}>
                    {t(line.name)} × {line.quantity}
                  </li>
                ))}
              </ul>
            </Cell>
            <Cell label="Total">
              <strong className="text-lg">{formatRupees(order.total)}</strong>
            </Cell>
            <Cell label="Status">
              <span className={`chip ${statusColour[order.status]}`}>{t(order.status)}</span>
            </Cell>
            <td role="cell" className="max-xl:mt-auto max-xl:pt-3 max-xl:empty:hidden xl:py-2.5">
              {order.status === 'Confirmed' && (
                <button
                  type="button"
                  aria-label={ml ? `${order.id} റദ്ദാക്കുക` : `Cancel order ${order.id}`}
                  className="btn border-[1.5px] border-rule px-4 text-base whitespace-nowrap text-alert hover:border-alert hover:bg-alert-tint max-xl:w-full"
                  onClick={() => onCancel(order)}
                >
                  {t('Cancel order')}
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Cell({ label, children }: { label: string; children: ReactNode }) {
  const { t } = useLanguage()
  return (
    <td role="cell" className="max-xl:grid max-xl:grid-cols-[7.5rem_1fr] max-xl:gap-2 max-xl:py-1 xl:py-5 xl:pr-4 xl:first:pl-5">
      <span aria-hidden="true" className="text-soft xl:hidden">
        {t(label)}
      </span>
      <div>{children}</div>
    </td>
  )
}
