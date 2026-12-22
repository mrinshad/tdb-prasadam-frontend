/** In-memory stand-in for a server. State lasts until the page is reloaded. */
import { normalizePhone, validateCollectionDetails } from '../lib/validation'
import * as seed from './seed'
import {
  ApiError,
  type Counter,
  type CreateOrderRequest,
  type Item,
  type Order,
  type OrdersPage,
  type OrdersQuery,
  type Temple,
} from './types'

export const ORDERS_PER_PAGE = 10

const envFailureRate = Number(import.meta.env.VITE_MOCK_FAILURE_RATE ?? 0.1)

const config = {
  minLatencyMs: 200,
  maxLatencyMs: 1000,
  failureRate: Number.isFinite(envFailureRate) ? envFailureRate : 0.1,
}

let items: Item[] = []
let orders: Order[] = []
/** Successful orders by idempotency key, with the payload that created them. */
let completed = new Map<string, { payload: string; orderId: string }>()
let forcedFailures = 0

export function configureMockApi(changes: Partial<typeof config>) {
  Object.assign(config, changes)
}

export function resetMockApi() {
  items = structuredClone(seed.items)
  orders = seed.seedOrders(new Date())
  completed = new Map()
  forcedFailures = 0
}

/** Makes the next `count` calls fail, regardless of the failure rate. */
export function failNextCalls(count = 1) {
  forcedFailures = count
}

resetMockApi()

/**
 * Waits, then may fail. Everything after this in an API function runs
 * synchronously, so a failed or concurrent call never leaves partial changes.
 */
async function simulateNetwork() {
  const { minLatencyMs, maxLatencyMs, failureRate } = config
  const fail = forcedFailures > 0 || Math.random() < failureRate
  if (forcedFailures > 0) forcedFailures -= 1
  await new Promise((resolve) =>
    setTimeout(resolve, minLatencyMs + Math.random() * (maxLatencyMs - minLatencyMs)),
  )
  if (fail) {
    throw new ApiError('UNAVAILABLE', 'We could not reach the prasadam service. Please try again.')
  }
}

function requireTemple(templeId: string): Temple {
  const temple = seed.temples.find((candidate) => candidate.id === templeId)
  if (!temple) throw new ApiError('NOT_FOUND', 'This temple is not available. Choose another temple.')
  return temple
}

export async function getTemples(): Promise<Temple[]> {
  await simulateNetwork()
  return structuredClone(seed.temples)
}

/** Includes inactive items, so callers can explain why a saved item is gone. */
export async function getItems(templeId: string): Promise<Item[]> {
  await simulateNetwork()
  requireTemple(templeId)
  return structuredClone(items.filter((item) => item.templeId === templeId))
}

export async function getCounters(templeId: string): Promise<Counter[]> {
  await simulateNetwork()
  requireTemple(templeId)
  return structuredClone(seed.counters.filter((counter) => counter.templeId === templeId))
}

export async function createOrder(request: CreateOrderRequest): Promise<Order> {
  const { idempotencyKey, ...details } = structuredClone(request)
  await simulateNetwork()

  const payload = JSON.stringify([
    details.templeId,
    details.counterId,
    details.devoteeName.trim(),
    normalizePhone(details.phone),
    details.collectionDate,
    details.lines.map((line) => [line.itemId, line.quantity]).sort(),
  ])
  const previous = completed.get(idempotencyKey)
  if (previous) {
    if (previous.payload !== payload) {
      throw new ApiError('CONFLICT', 'This order was already placed with different details.')
    }
    return structuredClone(findOrder(previous.orderId))
  }

  const temple = requireTemple(details.templeId)
  const counter = seed.counters.find(
    (candidate) => candidate.id === details.counterId && candidate.templeId === temple.id,
  )
  if (!counter) {
    throw new ApiError('INVALID', 'Choose a collection counter at the selected temple.')
  }
  const [detailsError] = Object.values(validateCollectionDetails(details))
  if (detailsError) throw new ApiError('INVALID', detailsError)

  const orderedItems = validateLines(temple.id, details.lines)

  const lines = orderedItems.map(({ item, quantity }) => ({
    itemId: item.id,
    name: item.name,
    price: item.price,
    quantity,
  }))
  const order: Order = {
    id: `TP-${10001 + orders.length}`,
    templeId: temple.id,
    templeName: temple.name,
    counterId: counter.id,
    counterName: counter.name,
    devoteeName: details.devoteeName.trim(),
    phone: normalizePhone(details.phone),
    collectionDate: details.collectionDate,
    lines,
    total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  }

  for (const { item, quantity } of orderedItems) item.stock -= quantity
  orders.push(order)
  completed.set(idempotencyKey, { payload, orderId: order.id })
  return structuredClone(order)
}

/** Checks every line before anything is changed. */
function validateLines(templeId: string, lines: CreateOrderRequest['lines']) {
  if (lines.length === 0) {
    throw new ApiError('INVALID', 'Your cart is empty. Add prasadam before placing an order.')
  }
  if (new Set(lines.map((line) => line.itemId)).size !== lines.length) {
    throw new ApiError('INVALID', 'An item appears twice in this order. Please review your cart.')
  }
  return lines.map(({ itemId, quantity }) => {
    const item = items.find((candidate) => candidate.id === itemId)
    if (!item || item.templeId !== templeId) {
      throw new ApiError('INVALID', 'An item in your cart is not offered at this temple. Remove it to continue.')
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new ApiError('INVALID', `Choose a quantity of 1 or more for ${item.name}.`)
    }
    if (!item.active) {
      throw new ApiError('STOCK_CHANGED', `${item.name} is no longer available. Remove it to continue.`)
    }
    if (quantity > item.maxPerOrder) {
      throw new ApiError('INVALID', `You can order up to ${item.maxPerOrder} of ${item.name} at a time.`)
    }
    if (quantity > item.stock) {
      throw new ApiError(
        'STOCK_CHANGED',
        item.stock === 0
          ? `${item.name} is now out of stock. Remove it to continue.`
          : `Only ${item.stock} of ${item.name} left. Reduce the quantity to continue.`,
      )
    }
    return { item, quantity }
  })
}

function findOrder(orderId: string): Order {
  const order = orders.find((candidate) => candidate.id === orderId)
  if (!order) throw new ApiError('NOT_FOUND', 'This order could not be found.')
  return order
}

export async function getOrders(query: OrdersQuery = {}): Promise<OrdersPage> {
  await simulateNetwork()
  const phone = normalizePhone(query.phone ?? '')
  // Orders are stored oldest first, so reversing gives a stable newest-first list.
  const matches = orders
    .filter(
      (order) =>
        (!query.collectionDate || order.collectionDate === query.collectionDate) &&
        (!query.status || order.status === query.status) &&
        order.phone.includes(phone),
    )
    .reverse()
  const pageCount = Math.max(1, Math.ceil(matches.length / ORDERS_PER_PAGE))
  const page = Math.min(Math.max(1, Math.trunc(query.page ?? 1) || 1), pageCount)
  const start = (page - 1) * ORDERS_PER_PAGE
  return structuredClone({
    orders: matches.slice(start, start + ORDERS_PER_PAGE),
    total: matches.length,
    page,
    pageCount,
  })
}

export async function cancelOrder(orderId: string): Promise<Order> {
  await simulateNetwork()
  const order = findOrder(orderId)
  if (order.status !== 'Confirmed') {
    throw new ApiError(
      'CONFLICT',
      `Order ${order.id} is already ${order.status.toLowerCase()} and cannot be cancelled.`,
    )
  }
  order.status = 'Cancelled'
  for (const line of order.lines) {
    const item = items.find((candidate) => candidate.id === line.itemId)
    if (item) item.stock += line.quantity
  }
  return structuredClone(order)
}
