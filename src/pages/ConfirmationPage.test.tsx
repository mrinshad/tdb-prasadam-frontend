import { screen, within } from '@testing-library/react'
import type { UserEvent } from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { configureMockApi, createOrder, failNextCalls, getItems, getOrders } from '../api/mockApi'
import { todayIst } from '../lib/dates'
import { renderApp } from '../test/renderApp'

const stockOf = async (id: string) =>
  (await getItems('sabarimala')).find((item) => item.id === id)!.stock

/** Opens checkout with two Aravana and one Appam, and fills in valid details. */
async function openFilledCheckout() {
  const lines = [
    { itemId: 'sabarimala-aravana', quantity: 2 },
    { itemId: 'sabarimala-appam', quantity: 1 },
  ]
  localStorage.setItem('prasadam.cart', JSON.stringify({ templeId: 'sabarimala', lines }))
  const { user } = renderApp('/checkout')
  await user.type(await screen.findByLabelText('Devotee name'), 'Test Devotee')
  await user.type(screen.getByLabelText('Mobile number'), '9876543210')
  await screen.findByRole('option', { name: 'Counter 3, Pamba' })
  await user.selectOptions(screen.getByLabelText('Collection counter'), 'Counter 3, Pamba')
  return user
}

const submit = (user: UserEvent, name = 'Place order') =>
  user.click(screen.getByRole('button', { name }))

test('double-clicking Place order creates one order, reduces stock once and clears the cart', async () => {
  const user = await openFilledCheckout()
  configureMockApi({ minLatencyMs: 50, maxLatencyMs: 50 })
  await user.dblClick(screen.getByRole('button', { name: 'Place order' }))
  expect(screen.getByRole('button', { name: 'Placing your order…' })).toBeDisabled()

  expect(await screen.findByRole('heading', { name: 'Your order is confirmed' })).toBeVisible()
  const main = within(screen.getByRole('main'))
  for (const text of ['TP-10051', 'Sabarimala Sree Dharma Sastha Temple', 'Counter 3, Pamba', 'Aravana × 2', 'Appam × 1', '₹250']) {
    expect(main.getByText(text)).toBeVisible()
  }
  expect(main.getByText(/No payment has been taken/)).toBeVisible()

  expect((await getOrders()).total).toBe(51)
  expect(await stockOf('sabarimala-aravana')).toBe(238)
  expect(screen.getByRole('link', { name: 'My cart' })).toBeVisible()
  await user.click(screen.getByRole('link', { name: 'Order more prasadam' }))
  expect(await screen.findByText('238 available')).toBeVisible()
})

test('a failed order keeps the cart and form, and a retry succeeds', async () => {
  const user = await openFilledCheckout()
  failNextCalls()
  await submit(user)

  expect(await screen.findByRole('alert')).toHaveTextContent('could not reach')
  expect(screen.getByLabelText('Devotee name')).toHaveValue('Test Devotee')
  expect(screen.getByLabelText('Collection counter')).toHaveDisplayValue('Counter 3, Pamba')
  expect(screen.getByRole('link', { name: 'My cart (3)' })).toBeVisible()
  expect(await stockOf('sabarimala-aravana')).toBe(240)

  expect(screen.getByRole('button', { name: 'Try again' })).toHaveFocus()
  await submit(user, 'Try again')
  expect(await screen.findByRole('heading', { name: 'Your order is confirmed' })).toBeVisible()
  expect((await getOrders()).total).toBe(51)
})

test('stock sold while checking out is explained and nothing is ordered', async () => {
  const user = await openFilledCheckout()
  for (let index = 0; index < 9; index += 1) {
    await createOrder({
      idempotencyKey: `other-${index}`,
      templeId: 'sabarimala',
      counterId: 'sabarimala-counter-1',
      devoteeName: 'Another Devotee',
      phone: '9000000000',
      collectionDate: todayIst(),
      lines: [{ itemId: 'sabarimala-appam', quantity: 20 }],
    })
  }
  await submit(user)
  expect(await screen.findByRole('alert')).toHaveTextContent('Appam is now out of stock')
  expect(await screen.findByText('Now out of stock. Remove it to continue.')).toBeVisible()
  expect(await stockOf('sabarimala-aravana')).toBe(240)

  await submit(user, 'Try again')
  expect(screen.getByRole('alert')).toHaveTextContent('needs attention')
  await user.click(screen.getByRole('button', { name: 'Remove Appam from cart' }))
  expect(screen.queryByRole('alert')).toBeNull()
  await submit(user)
  expect(await screen.findByRole('heading', { name: 'Your order is confirmed' })).toBeVisible()
})

test('opening the confirmation page without an order goes to the catalogue', async () => {
  renderApp('/confirmation')
  expect(await screen.findByRole('group', { name: 'Choose your temple' })).toBeVisible()
})
