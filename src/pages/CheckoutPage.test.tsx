import { screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { addDays, todayIst } from '../lib/dates'
import { renderApp } from '../test/renderApp'

function saveCart(lines: { itemId: string; quantity: number }[]) {
  localStorage.setItem('prasadam.cart', JSON.stringify({ templeId: 'sabarimala', lines }))
}

const cartBar = () => within(screen.getByRole('region', { name: 'Your cart' }))

test('adding items updates the total, and the cart survives a refresh', async () => {
  const { user, unmount } = renderApp()
  await user.click(await screen.findByRole('button', { name: 'Add to cart: Aravana' }))
  await user.click(screen.getByRole('button', { name: 'Add one more Aravana' }))
  await user.click(screen.getByRole('button', { name: 'Add to cart: Appam' }))
  expect(cartBar().getByText('₹250')).toBeVisible()

  unmount()
  const second = renderApp()
  expect(await screen.findByText('₹250')).toBeVisible()
  await second.user.click(screen.getByRole('link', { name: 'View cart and order' }))
  expect(await screen.findByText('2 × ₹100 per tin')).toBeVisible()

  await second.user.click(screen.getByRole('button', { name: 'Remove one Aravana' }))
  expect(screen.getByText('Total').nextSibling).toHaveTextContent('₹150')
  await second.user.click(screen.getByRole('button', { name: 'Remove Aravana from cart' }))
  expect(screen.getByRole('heading', { name: 'Your cart' })).toHaveFocus()
  await second.user.click(screen.getByRole('button', { name: 'Remove Appam from cart' }))
  expect(screen.getByText('Your cart is empty')).toBeVisible()
})

test('stops at the stock level, at the order limit, and for out-of-stock items', async () => {
  saveCart([
    { itemId: 'sabarimala-sharkara', quantity: 3 },
    { itemId: 'sabarimala-panchamritham', quantity: 5 },
  ])
  const { user } = renderApp()
  const add = await screen.findByRole('button', { name: 'Add one more Sharkara Payasam' })
  await user.click(add)
  expect(screen.getByText('You have all 4 that are left.')).toBeVisible()
  await user.click(add)
  expect(screen.getByText('4 in cart')).toBeVisible()

  expect(screen.getByText('You have reached the limit of 5 per order.')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Add one more Panchamritham' }))
  expect(screen.getByText('5 in cart')).toBeVisible()

  expect(screen.getByRole('button', { name: 'Add to cart: Laddu' })).toBeDisabled()
})

test('explains saved items that are no longer available', async () => {
  saveCart([
    { itemId: 'sabarimala-modakam', quantity: 1 },
    { itemId: 'sabarimala-sharkara', quantity: 9 },
  ])
  renderApp('/checkout')
  expect(await screen.findByText('No longer available. Remove it to continue.')).toBeVisible()
  expect(screen.getByText('Only 4 left. Reduce the quantity to continue.')).toBeVisible()
})

test('switching temple with a full cart asks first', async () => {
  saveCart([{ itemId: 'sabarimala-aravana', quantity: 2 }])
  const { user } = renderApp()
  await user.click(await screen.findByRole('radio', { name: /Vaikom/ }))
  await user.click(screen.getByRole('button', { name: 'Stay with Sabarimala' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(screen.getByRole('radio', { name: /Sabarimala/ })).toBeChecked()
  expect(await screen.findByText('2 in cart')).toBeVisible()

  await user.click(screen.getByRole('radio', { name: /Vaikom/ }))
  await user.click(screen.getByRole('button', { name: 'Empty cart and change' }))
  expect(await screen.findByRole('heading', { name: 'Prasadam at Vaikom' })).toBeVisible()
  expect(screen.queryByRole('region', { name: 'Your cart' })).toBeNull()
})

test('shows a message on each invalid field and rejects past dates', async () => {
  saveCart([{ itemId: 'sabarimala-aravana', quantity: 1 }])
  const { user } = renderApp('/checkout')
  const name = await screen.findByLabelText('Devotee name')
  const phone = screen.getByLabelText('Mobile number')
  const counter = screen.getByLabelText('Collection counter')
  const date = screen.getByLabelText('Collection date')
  expect(date).toHaveValue(todayIst())
  await screen.findByRole('option', { name: 'Counter 3, Pamba' })

  await user.type(phone, '12345')
  await user.clear(date)
  await user.type(date, addDays(todayIst(), -1))
  await user.click(screen.getByRole('button', { name: 'Check my details' }))

  expect(name).toHaveFocus()
  expect(name).toHaveAccessibleDescription(/Enter the name/)
  expect(phone).toHaveAccessibleDescription(/10-digit Indian mobile number/)
  expect(counter).toHaveAccessibleDescription(/Choose the counter/)
  expect(date).toHaveAccessibleDescription(/date has passed/)

  await user.type(name, 'Test Devotee')
  await user.clear(phone)
  await user.type(phone, '98765 43210')
  await user.selectOptions(counter, 'Counter 3, Pamba')
  await user.clear(date)
  await user.type(date, todayIst())
  expect(name).toBeValid()
  expect(screen.getByText('Your collection details are complete.')).toBeVisible()
})
