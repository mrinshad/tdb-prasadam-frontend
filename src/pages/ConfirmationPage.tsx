import { CircleCheck } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router'
import type { Order } from '../api/types'
import { templeImages } from '../assets/images'
import { ItemPicture } from '../features/catalogue/ItemPicture'
import { formatDate } from '../lib/dates'
import { formatRupees } from '../lib/money'

/** The order travels in history state, so it is still shown after a refresh. */
export function ConfirmationPage() {
  const order = (useLocation().state as { order?: Order } | null)?.order
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="wrap max-w-5xl pt-6 sm:pt-10">
      <title>Order confirmed | TDB Prasadam</title>
      <div className="grid overflow-hidden rounded-3xl bg-kumkum-deep text-white md:grid-cols-[3fr_2fr]">
        <div className="p-6 sm:p-10">
          <CircleCheck aria-hidden="true" className="size-12 text-lamp" strokeWidth={1.75} />
          <h1 className="mt-4 text-4xl sm:text-5xl">Your order is confirmed</h1>
          <p className="mt-3 text-sandal">
            Thank you, {order.devoteeName}. Keep this order number for collection.
          </p>
          <p className="mt-8 text-sandal">Order number</p>
          <p className="font-display text-5xl leading-tight font-semibold text-lamp tabular-nums sm:text-6xl">
            {order.id}
          </p>
        </div>
        {templeImages[order.templeId] && (
          <img src={templeImages[order.templeId]} alt="" className="size-full object-cover max-md:h-44" />
        )}
      </div>

      <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
        <Detail term="Temple">{order.templeName}</Detail>
        <Detail term="Collection counter">{order.counterName}</Detail>
        <Detail term="Collection date">{formatDate(order.collectionDate)}</Detail>
        <Detail term="Mobile number">{order.phone}</Detail>
      </dl>

      <div className="mt-12 grid items-start gap-x-14 gap-y-12 md:grid-cols-2">
        <section>
          <h2 className="text-3xl">Your prasadam</h2>
          <ul className="mt-4 border-t border-rule">
            {order.lines.map((line) => (
              <li key={line.itemId} className="flex items-center gap-4 border-b border-rule py-3">
                <ItemPicture name={line.name} className="size-14 shrink-0 rounded-xl" />
                <span>
                  {line.name} × {line.quantity}
                </span>
                <span className="ml-auto tabular-nums">{formatRupees(line.price * line.quantity)}</span>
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
        </section>
        <section className="rounded-3xl bg-sandal p-6 sm:p-8">
          <h2 className="text-3xl">How to collect</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-6 marker:font-bold marker:text-kumkum">
            <li>Write down the order number or take a photo of this page.</li>
            <li>
              Go to {order.counterName} on {formatDate(order.collectionDate)}.
            </li>
            <li>Tell the counter staff your order number or mobile number.</li>
          </ol>
          <Link to="/" className="btn btn-primary mt-7">
            Order more prasadam
          </Link>
        </section>
      </div>
    </div>
  )
}

function Detail({ term, children }: { term: string; children: string }) {
  return (
    <div>
      <dt className="text-base text-soft">{term}</dt>
      <dd className="text-xl font-semibold">{children}</dd>
    </div>
  )
}
