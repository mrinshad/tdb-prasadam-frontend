import { Check } from 'lucide-react'
import { Link, Navigate, useLocation } from 'react-router'
import type { Order } from '../api/types'
import { LotusMark } from '../components/LotusMark'
import { formatDate } from '../lib/dates'
import { formatRupees } from '../lib/money'

/** The order travels in history state, so it is still shown after a refresh. */
export function ConfirmationPage() {
  const order = (useLocation().state as { order?: Order } | null)?.order
  if (!order) return <Navigate to="/" replace />

  return (
    <div className="column relative -mt-20 -mb-16 bg-stone pt-26 pb-14 sm:pt-34 sm:pb-20">
      <title>Order confirmed | TDB Prasadam</title>
      <div className="relative grid items-start gap-x-14 gap-y-9 lg:grid-cols-[1fr_minmax(0,31rem)] lg:grid-rows-[auto_1fr]">
        <div>
          <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-leaf text-white">
            <Check size={30} strokeWidth={3} />
          </span>
          <h1 className="mt-6 max-w-[11ch] text-[2.625rem] leading-[1.04] sm:text-6xl">
            Your order is confirmed
          </h1>
          <p className="mt-4 max-w-[36ch] text-lg text-soft">
            Thank you, {order.devoteeName}. Keep this order number for collection.
          </p>
        </div>

        <section
          aria-label="Collection receipt"
          className="rounded-3xl bg-white shadow-lift lg:row-span-2"
        >
          <div className="flex items-start justify-between gap-4 p-6 pb-0 sm:p-8 sm:pb-0">
            <div>
              <p className="text-soft">Order number</p>
              <p className="text-[2.75rem] leading-tight font-bold tracking-tight text-lotus sm:text-5xl">
                {order.id}
              </p>
            </div>
            <LotusMark className="h-9 w-11 shrink-0" />
          </div>
          <dl className="grid gap-x-6 gap-y-4 p-6 sm:grid-cols-2 sm:p-8">
            <Detail term="Collection counter">{order.counterName}</Detail>
            <Detail term="Collection date">{formatDate(order.collectionDate)}</Detail>
            <Detail term="Temple">{order.templeName}</Detail>
            <Detail term="Mobile number">{order.phone}</Detail>
          </dl>

          {/* The tear line of a paper receipt. */}
          <div aria-hidden="true" className="flex items-center overflow-clip">
            <span className="-ml-3.5 size-7 shrink-0 rounded-full bg-stone" />
            <span className="mx-2 flex-1 border-t-2 border-dashed border-rule" />
            <span className="-mr-3.5 size-7 shrink-0 rounded-full bg-stone" />
          </div>

          <div className="p-6 sm:p-8">
            <h2 className="text-xl">Your prasadam</h2>
            <ul className="mt-3 space-y-2.5">
              {order.lines.map((line) => (
                <li key={line.itemId} className="flex justify-between gap-4">
                  <span>
                    {line.name} × {line.quantity}
                  </span>
                  <span>{formatRupees(line.price * line.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-baseline justify-between gap-4 border-t border-rule pt-5 text-xl font-bold">
              <span>Total amount</span>
              <span className="text-3xl tracking-tight">{formatRupees(order.total)}</span>
            </p>
            <p className="mt-4 text-base text-soft">
              No payment has been taken. This page is not a payment receipt.
            </p>
          </div>
        </section>

        <div className="lg:col-start-1">
          <h2 className="text-2xl">How to collect</h2>
          <ol className="mt-4 max-w-[30rem] space-y-4">
            {[
              'Write down the order number or take a photo of this page.',
              `Go to ${order.counterName} on ${formatDate(order.collectionDate)}.`,
              'Tell the counter staff your order number or mobile number.',
            ].map((step, index) => (
              <li key={step} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 text-xl leading-7 font-bold text-lotus"
                >
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <Link to="/#temples" className="btn btn-primary mt-8 min-h-14 px-7 text-lg">
            Order more prasadam
          </Link>
        </div>
      </div>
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
