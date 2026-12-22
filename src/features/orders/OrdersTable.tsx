import type { ReactNode } from 'react'
import type { Order, OrderStatus } from '../../api/types'
import { formatShortDate } from '../../lib/dates'
import { formatRupees } from '../../lib/money'

const statusColour: Record<OrderStatus, string> = {
  Confirmed: 'text-leaf',
  Collected: 'text-soft',
  Cancelled: 'text-alert',
}

const columns = ['Order', 'Collection date', 'Devotee', 'Temple', 'Prasadam', 'Total', 'Status', 'Action']

/**
 * A table on wide screens and stacked records on narrow ones. The explicit
 * roles keep table semantics where CSS changes the display of its elements.
 */
export function OrdersTable({ orders, onCancel }: { orders: Order[]; onCancel: (order: Order) => void }) {
  return (
    <table role="table" aria-label="Orders" className="w-full text-left max-lg:block lg:text-base">
      <thead role="rowgroup" className="max-lg:sr-only">
        <tr role="row" className="border-b-2 border-kumkum">
          {columns.map((column) => (
            <th key={column} role="columnheader" scope="col" className="py-3 pr-4 font-semibold last:pr-0">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-lg:block max-lg:border-t-2 max-lg:border-kumkum">
        {orders.map((order) => (
          <tr key={order.id} role="row" className="border-b border-rule align-top transition-colors lg:hover:bg-sandal/50 max-lg:block max-lg:py-4">
            <Cell label="Order">
              <strong className="whitespace-nowrap">{order.id}</strong>
            </Cell>
            <Cell label="Collection date">
              <span className="whitespace-nowrap">{formatShortDate(order.collectionDate)}</span>
            </Cell>
            <Cell label="Devotee">
              {order.devoteeName}
              <br />
              <span className="tabular-nums">{order.phone}</span>
            </Cell>
            <Cell label="Temple">{order.templeName}</Cell>
            <Cell label="Prasadam">
              <ul>
                {order.lines.map((line) => (
                  <li key={line.itemId}>
                    {line.name} × {line.quantity}
                  </li>
                ))}
              </ul>
            </Cell>
            <Cell label="Total">
              <strong className="tabular-nums">{formatRupees(order.total)}</strong>
            </Cell>
            <Cell label="Status">
              <strong className={`flex items-center gap-2 ${statusColour[order.status]}`}>
                <span aria-hidden="true" className="size-2 rounded-full bg-current" />
                {order.status}
              </strong>
            </Cell>
            <td role="cell" className="max-lg:block max-lg:pt-3 lg:py-2">
              {order.status === 'Confirmed' && (
                <button
                  type="button"
                  aria-label={`Cancel order ${order.id}`}
                  className="btn px-3.5 whitespace-nowrap text-alert shadow-[inset_0_0_0_1.5px] shadow-alert hover:bg-alert-tint"
                  onClick={() => onCancel(order)}
                >
                  Cancel order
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
  return (
    <td role="cell" className="max-lg:grid max-lg:grid-cols-[8.5rem_1fr] max-lg:gap-2 max-lg:py-1 lg:py-4 lg:pr-4">
      <span aria-hidden="true" className="text-soft lg:hidden">
        {label}
      </span>
      <div>{children}</div>
    </td>
  )
}
