export interface Temple {
  id: string
  name: string
  /** Short place name used in the temple picker. */
  place: string
  placeMl: string
  district: string
}

export interface Item {
  id: string
  templeId: string
  name: string
  nameMl: string
  /** What one unit is, for example "Tin". */
  unit: string
  /** Whole rupees. */
  price: number
  active: boolean
  stock: number
  maxPerOrder: number
}

export interface Counter {
  id: string
  templeId: string
  name: string
}

export type OrderStatus = 'Confirmed' | 'Collected' | 'Cancelled'

export interface OrderLine {
  itemId: string
  name: string
  price: number
  quantity: number
}

/** Names and prices are snapshots taken when the order was placed. */
export interface Order {
  /** The order number shown to devotees, for example "TP-10051". */
  id: string
  templeId: string
  templeName: string
  counterId: string
  counterName: string
  devoteeName: string
  phone: string
  /** YYYY-MM-DD in IST. */
  collectionDate: string
  lines: OrderLine[]
  total: number
  status: OrderStatus
  createdAt: string
}

export interface CreateOrderRequest {
  /** Repeating a successful key with the same details returns the original order. */
  idempotencyKey: string
  templeId: string
  counterId: string
  devoteeName: string
  phone: string
  collectionDate: string
  lines: { itemId: string; quantity: number }[]
}

export interface OrdersQuery {
  collectionDate?: string
  status?: OrderStatus
  /** Matches any part of the phone number. */
  phone?: string
  page?: number
}

export interface OrdersPage {
  orders: Order[]
  total: number
  page: number
  pageCount: number
}

export type ApiErrorCode = 'UNAVAILABLE' | 'INVALID' | 'STOCK_CHANGED' | 'NOT_FOUND' | 'CONFLICT'

/** `message` is always safe to show to the user. */
export class ApiError extends Error {
  readonly code: ApiErrorCode

  constructor(code: ApiErrorCode, message: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}
