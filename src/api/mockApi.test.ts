import { expect, test } from 'vitest'
import { addDays, todayIst } from '../lib/dates'
import { cancelOrder, createOrder, failNextCalls, getItems, getOrders, getTemples } from './mockApi'
import type { CreateOrderRequest } from './types'

const request = (changes: Partial<CreateOrderRequest> = {}): CreateOrderRequest => ({
  idempotencyKey: 'key-1',
  templeId: 'sabarimala',
  counterId: 'sabarimala-counter-1',
  devoteeName: 'Test Devotee',
  phone: '98765 43210',
  collectionDate: todayIst(),
  lines: [
    { itemId: 'sabarimala-aravana', quantity: 2 },
    { itemId: 'sabarimala-appam', quantity: 1 },
  ],
  ...changes,
})

const stockOf = async (id: string) =>
  (await getItems(id.split('-')[0])).find((item) => item.id === id)!.stock

test('returned data cannot change the store', async () => {
  const temples = await getTemples()
  temples[0].name = 'Changed'
  const items = await getItems('sabarimala')
  items[0].stock = 0
  expect((await getTemples())[0].name).not.toBe('Changed')
  expect(await stockOf('sabarimala-aravana')).toBe(240)
})

test('creates an order with authoritative totals and reduces stock', async () => {
  const order = await createOrder(request())
  expect(order).toMatchObject({ status: 'Confirmed', total: 250, phone: '9876543210' })
  expect(await stockOf('sabarimala-aravana')).toBe(238)
  expect((await getOrders()).orders[0].id).toBe(order.id)
})

test('repeating a successful key returns the same order without using more stock', async () => {
  const [first, second] = await Promise.all([createOrder(request()), createOrder(request())])
  expect(second.id).toBe(first.id)
  expect(await stockOf('sabarimala-aravana')).toBe(238)
  await expect(createOrder(request({ devoteeName: 'Someone else' }))).rejects.toMatchObject({
    code: 'CONFLICT',
  })
})

test('a failed request changes nothing and can be retried with the same key', async () => {
  failNextCalls()
  await expect(createOrder(request())).rejects.toMatchObject({ code: 'UNAVAILABLE' })
  expect(await stockOf('sabarimala-aravana')).toBe(240)
  await expect(createOrder(request())).resolves.toMatchObject({ total: 250 })
})

test.each([
  ['an unknown temple', { templeId: 'nowhere' }],
  ['a counter from another temple', { counterId: 'vaikom-counter-1' }],
  ['a short phone number', { phone: '12345' }],
  ['a past date', { collectionDate: addDays(todayIst(), -1) }],
  ['no items', { lines: [] }],
  ['an item from another temple', { lines: [{ itemId: 'vaikom-appam', quantity: 1 }] }],
  ['an inactive item', { lines: [{ itemId: 'sabarimala-modakam', quantity: 1 }] }],
  ['a fractional quantity', { lines: [{ itemId: 'sabarimala-appam', quantity: 1.5 }] }],
  ['more than the order limit', { lines: [{ itemId: 'sabarimala-aravana', quantity: 31 }] }],
  [
    'more than the stock on a later line',
    {
      lines: [
        { itemId: 'sabarimala-aravana', quantity: 1 },
        { itemId: 'sabarimala-sharkara', quantity: 5 },
      ],
    },
  ],
])('rejects %s without changing stock or orders', async (_, changes) => {
  await expect(createOrder(request(changes))).rejects.toThrow()
  expect(await stockOf('sabarimala-aravana')).toBe(240)
  expect((await getOrders()).total).toBe(50)
})

test('cancelling restores stock only once', async () => {
  const order = await createOrder(request())
  await expect(cancelOrder(order.id)).resolves.toMatchObject({ status: 'Cancelled' })
  await expect(cancelOrder(order.id)).rejects.toMatchObject({ code: 'CONFLICT' })
  expect(await stockOf('sabarimala-aravana')).toBe(240)
})

test('filters orders and returns stable pages of ten, newest first', async () => {
  const first = await getOrders({ page: 1 })
  const second = await getOrders({ page: 2 })
  const ids = [...first.orders, ...second.orders].map((order) => order.id)
  expect(first.pageCount).toBe(5)
  expect(new Set(ids).size).toBe(20)
  expect(ids).toEqual([...ids].sort().reverse())

  const confirmed = await getOrders({ status: 'Confirmed' })
  expect(confirmed.total).toBeGreaterThan(0)
  expect(confirmed.orders.every((order) => order.status === 'Confirmed')).toBe(true)

  const phone = first.orders[0].phone
  expect((await getOrders({ phone: phone.slice(3) })).orders.map((o) => o.phone)).toContain(phone)
})
