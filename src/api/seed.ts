/**
 * Illustrative sample data. The temples are real, but offerings, prices, pack
 * sizes, counters, stock and orders are made up for this application.
 */
import { addDays, toIstDate } from '../lib/dates'
import type { Counter, Item, Order, OrderStatus, Temple } from './types'

export const temples: Temple[] = [
  {
    id: 'sabarimala',
    name: 'Sabarimala Sree Dharma Sastha Temple',
    place: 'Sabarimala',
    placeMl: 'ശബരിമല',
    district: 'Pathanamthitta',
  },
  {
    id: 'ettumanoor',
    name: 'Ettumanoor Mahadeva Temple',
    place: 'Ettumanoor',
    placeMl: 'ഏറ്റുമാനൂർ',
    district: 'Kottayam',
  },
  {
    id: 'vaikom',
    name: 'Vaikom Mahadeva Temple',
    place: 'Vaikom',
    placeMl: 'വൈക്കം',
    district: 'Kottayam',
  },
  {
    id: 'aranmula',
    name: 'Aranmula Parthasarathy Temple',
    place: 'Aranmula',
    placeMl: 'ആറന്മുള',
    district: 'Pathanamthitta',
  },
  {
    id: 'chengannur',
    name: 'Chengannur Mahadeva Temple',
    place: 'Chengannur',
    placeMl: 'ചെങ്ങന്നൂർ',
    district: 'Alappuzha',
  },
]

const counterNames: Record<string, string[]> = {
  sabarimala: ['Counter 1, Sannidhanam', 'Counter 2, Sannidhanam', 'Counter 3, Pamba'],
  ettumanoor: ['Counter 1, West entrance', 'Counter 2, East entrance'],
  vaikom: ['Counter 1, East entrance', 'Counter 2, North entrance'],
  aranmula: ['Counter 1, East entrance', 'Counter 2, River side'],
  chengannur: ['Counter 1, East entrance', 'Counter 2, West entrance'],
}

export const counters: Counter[] = Object.entries(counterNames).flatMap(([templeId, names]) =>
  names.map((name, index) => ({ id: `${templeId}-counter-${index + 1}`, templeId, name })),
)

/**
 * Maximum quantity per order. The Aravana limit follows a reported restriction
 * (see README); every other limit is an assumption of this application.
 */
const products = {
  aravana: { name: 'Aravana', nameMl: 'അരവണ', unit: 'Tin', maxPerOrder: 30 },
  appam: { name: 'Appam', nameMl: 'അപ്പം', unit: 'Packet', maxPerOrder: 20 },
  unniyappam: { name: 'Unniyappam', nameMl: 'ഉണ്ണിയപ്പം', unit: 'Packet', maxPerOrder: 20 },
  palpayasam: { name: 'Palpayasam', nameMl: 'പാൽപ്പായസം', unit: 'Container', maxPerOrder: 5 },
  neypayasam: { name: 'Neypayasam', nameMl: 'നെയ്പ്പായസം', unit: 'Container', maxPerOrder: 5 },
  sharkara: { name: 'Sharkara Payasam', nameMl: 'ശർക്കര പായസം', unit: 'Container', maxPerOrder: 5 },
  modakam: { name: 'Modakam', nameMl: 'മോദകം', unit: 'Packet', maxPerOrder: 10 },
  laddu: { name: 'Laddu', nameMl: 'ലഡ്ഡു', unit: 'Packet', maxPerOrder: 10 },
  panchamritham: { name: 'Panchamritham', nameMl: 'പഞ്ചാമൃതം', unit: 'Jar', maxPerOrder: 5 },
  ada: { name: 'Ada', nameMl: 'അട', unit: 'Packet', maxPerOrder: 10 },
  aval: { name: 'Aval Nivedyam', nameMl: 'അവൽ നിവേദ്യം', unit: 'Packet', maxPerOrder: 10 },
  thrimadhuram: { name: 'Thrimadhuram', nameMl: 'ത്രിമധുരം', unit: 'Cup', maxPerOrder: 5 },
}

type ProductKey = keyof typeof products
/** [product, price, stock, active] */
type CatalogueRow = [ProductKey, number, number, boolean?]

const catalogue: Record<string, CatalogueRow[]> = {
  sabarimala: [
    ['aravana', 100, 240],
    ['appam', 50, 180],
    ['unniyappam', 40, 60],
    ['sharkara', 80, 4],
    ['neypayasam', 90, 25],
    ['panchamritham', 125, 18],
    ['laddu', 60, 0],
    ['aval', 30, 45],
    ['modakam', 50, 30, false],
  ],
  ettumanoor: [
    ['aravana', 110, 35],
    ['appam', 45, 50],
    ['unniyappam', 40, 80],
    ['palpayasam', 100, 12],
    ['sharkara', 85, 20],
    ['modakam', 50, 3],
    ['ada', 35, 40],
    ['thrimadhuram', 25, 0],
    ['neypayasam', 95, 15, false],
  ],
  vaikom: [
    ['palpayasam', 110, 22],
    ['neypayasam', 95, 5],
    ['sharkara', 80, 16],
    ['appam', 45, 40],
    ['unniyappam', 35, 70],
    ['modakam', 45, 28],
    ['laddu', 55, 0],
    ['panchamritham', 120, 14],
    ['aravana', 105, 20, false],
    ['aval', 30, 32],
  ],
  aranmula: [
    ['palpayasam', 120, 30],
    ['aravana', 105, 26],
    ['unniyappam', 40, 55],
    ['appam', 50, 4],
    ['panchamritham', 115, 10],
    ['aval', 25, 60],
    ['ada', 40, 0],
    ['laddu', 60, 24],
    ['modakam', 45, 18, false],
  ],
  chengannur: [
    ['sharkara', 75, 18],
    ['neypayasam', 90, 14],
    ['aravana', 100, 32],
    ['appam', 45, 48],
    ['unniyappam', 35, 2],
    ['modakam', 50, 36],
    ['thrimadhuram', 30, 25],
    ['panchamritham', 110, 0],
    ['palpayasam', 105, 12, false],
  ],
}

export const items: Item[] = Object.entries(catalogue).flatMap(([templeId, rows]) =>
  rows.map(([key, price, stock, active = true]) => ({
    ...products[key],
    id: `${templeId}-${key}`,
    templeId,
    price,
    stock,
    active,
  })),
)

const sampleNames = [
  'Anitha K', 'Biju M', 'Chitra S', 'Deepak R', 'Geetha P', 'Hari N', 'Indu V', 'Jayan T',
  'Kavitha B', 'Lakshmi A', 'Manoj C', 'Nisha D', 'Omana G', 'Prasad J', 'Rekha L', 'Suresh E',
]

const HOUR_MS = 60 * 60 * 1000

function seedStatus(index: number, collectionDate: string, today: string): OrderStatus {
  if (index % 7 === 3) return 'Cancelled'
  if (collectionDate < today) return 'Collected'
  if (collectionDate === today && index % 2 === 1) return 'Collected'
  return 'Confirmed'
}

/** Fifty past orders, oldest first. Stock above already accounts for them. */
export function seedOrders(now: Date): Order[] {
  const today = toIstDate(now)
  return Array.from({ length: 50 }, (_, index) => {
    const temple = temples[index % temples.length]
    const templeCounters = counters.filter((counter) => counter.templeId === temple.id)
    const templeItems = items.filter((item) => item.templeId === temple.id && item.active)
    const createdAt = new Date(now.getTime() - (50 - index) * 4 * HOUR_MS)
    const collectionDate = addDays(toIstDate(createdAt), index % 4)
    const counter = templeCounters[index % templeCounters.length]
    const lines = Array.from({ length: 1 + (index % 3) }, (_, offset) => {
      const item = templeItems[(index + offset) % templeItems.length]
      return {
        itemId: item.id,
        name: item.name,
        price: item.price,
        quantity: 1 + ((index + offset) % 4),
      }
    })
    return {
      id: `TP-${10001 + index}`,
      templeId: temple.id,
      templeName: temple.name,
      counterId: counter.id,
      counterName: counter.name,
      devoteeName: sampleNames[index % sampleNames.length],
      // Obvious placeholder numbers, not real contacts.
      phone: String(9000000000 + (index + 1) * 1111),
      collectionDate,
      lines,
      total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
      status: seedStatus(index, collectionDate, today),
      createdAt: createdAt.toISOString(),
    }
  })
}
