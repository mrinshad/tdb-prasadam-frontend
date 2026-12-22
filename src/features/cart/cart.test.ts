import { expect, test } from 'vitest'
import { getItems } from '../../api/mockApi'
import { cartReducer, emptyCart, parseCart, priceCart } from './cart'

test('two Aravana at ₹100 and one Appam at ₹50 total ₹250', async () => {
  const items = await getItems('sabarimala')
  const lines = [
    { itemId: 'sabarimala-aravana', quantity: 2 },
    { itemId: 'sabarimala-appam', quantity: 1 },
  ]
  expect(priceCart(lines, items).total).toBe(250)
})

test('flags lines that can no longer be ordered and leaves unavailable items out of the total', async () => {
  const items = await getItems('sabarimala')
  const { rows, total } = priceCart(
    [
      { itemId: 'sabarimala-sharkara', quantity: 5 },
      { itemId: 'sabarimala-aravana', quantity: 31 },
      { itemId: 'sabarimala-laddu', quantity: 1 },
      { itemId: 'sabarimala-modakam', quantity: 1 },
      { itemId: 'missing', quantity: 1 },
      { itemId: 'sabarimala-appam', quantity: 1 },
    ],
    items,
  )
  expect(rows.map((row) => row.problem)).toEqual([
    'Only 4 left. Reduce the quantity to continue.',
    'The limit is 30 per order. Reduce the quantity to continue.',
    'Now out of stock. Remove it to continue.',
    'No longer available. Remove it to continue.',
    'No longer available. Remove it to continue.',
    undefined,
  ])
  expect(total).toBe(5 * 80 + 31 * 100 + 60 + 50)
})

test('never mixes temples in one cart', () => {
  const action = { type: 'setQuantity', quantity: 1 } as const
  const first = cartReducer(emptyCart, { ...action, templeId: 'a', itemId: 'a-1' })
  expect(cartReducer(first, { ...action, templeId: 'b', itemId: 'b-1' })).toEqual({
    templeId: 'b',
    lines: [{ itemId: 'b-1', quantity: 1 }],
  })
})

test.each([null, 'not json', 'null', '{"templeId":1,"lines":[]}', '{"templeId":"a"}'])(
  'ignores unusable saved data: %s',
  (saved) => expect(parseCart(saved)).toEqual(emptyCart),
)

test('keeps only well-formed lines from saved data', () => {
  const lines = [
    { itemId: 'a-1', quantity: 2 },
    { itemId: 'a-2', quantity: -1 },
    { itemId: 'a-3', quantity: 1.5 },
    { quantity: 1 },
    null,
  ]
  expect(parseCart(JSON.stringify({ templeId: 'a', lines })).lines).toEqual([lines[0]])
})
