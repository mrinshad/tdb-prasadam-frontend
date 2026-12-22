import { CircleCheck } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router'
import type { Order } from '../api/types'
import { formatDate } from '../lib/dates'
import { formatRupees } from '../lib/money'

/** The order travels in history state, so it is still shown after a refresh. */
export function ConfirmationPage() {
  const order = (useLocation().state as { order?: Order } | null)?.order
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-2xl">
      <title>Order confirmed | TDB Prasadam</title>
      <div className="flex items-start gap-4">
        <CircleCheck aria-hidden="true" className="mt-1 size-10 shrink-0 text-leaf" />
        <div>
          <h1 className="text-3xl sm:text-4xl">Your order is confirmed</h1>
          <p className="mt-1">Thank you, {order.devoteeName}. Keep this order number for collection.</p>
        </div>
      </div>

      <div className="mt-6 border-t-4 border-brass-light bg-sand px-5 py-5">
        <p>Order number</p>
        <p className="text-4xl font-bold tracking-wide [font-stretch:115%]">{order.id}</p>
      </div>

      <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <Detail term="Temple">{order.templeName}</Detail>
        <Detail term="Collection counter">{order.counterName}</Detail>
        <Detail term="Collection date">{formatDate(order.collectionDate)}</Detail>
        <Detail term="Mobile number">{order.phone}</Detail>
      </dl>

      <h2 className="mt-8 text-2xl">Your prasadam</h2>
      <ul className="mt-3 border-t-2 border-leaf">
        {order.lines.map((line) => (
          <li key={line.itemId} className="flex justify-between gap-4 border-b border-rule py-3">
            <span>
              {line.name} × {line.quantity}
            </span>
            <span className="tabular-nums">{formatRupees(line.price * line.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="flex justify-between gap-4 py-4 text-2xl font-bold">
        <span>Total amount</span>
        <span className="tabular-nums">{formatRupees(order.total)}</span>
      </p>
      <p className="text-base text-soft">
        No payment has been taken. This page is not a payment receipt.
      </p>

      <h2 className="mt-8 text-2xl">How to collect</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 marker:font-bold">
        <li>Write down the order number or take a photo of this page.</li>
        <li>
          Go to {order.counterName} on {formatDate(order.collectionDate)}.
        </li>
        <li>Tell the counter staff your order number or mobile number.</li>
      </ol>

      <Link to="/" className="btn btn-primary mt-8">
        Order more prasadam
      </Link>
    </div>
  )
}

function Detail({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="text-base text-soft">{term}</dt>
      <dd className="font-semibold">{children}</dd>
    </div>
  )
}
