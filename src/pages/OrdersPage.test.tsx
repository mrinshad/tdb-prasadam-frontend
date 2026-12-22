import { screen, waitFor, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failNextCalls, getItems, getOrders } from '../api/mockApi'
import { renderApp } from '../test/renderApp'

const table = () => screen.findByRole('table', { name: 'Orders' })
const rows = () => within(screen.getByRole('table', { name: 'Orders' })).getAllByRole('row').slice(1)

test('filtering shows matching orders only and goes back to page one', async () => {
  const { user } = renderApp('/orders?page=3')
  expect(await screen.findByText('Page 3 of 5')).toBeVisible()

  await user.selectOptions(screen.getByLabelText('Status'), 'Confirmed')
  const { total } = await getOrders({ status: 'Confirmed' })
  expect(await screen.findByText(`${total} orders found`)).toBeVisible()
  expect(screen.queryByText(/Page 3/)).toBeNull()
  for (const row of rows()) expect(within(row).getByText('Confirmed')).toBeVisible()
})

test('filters by collection date and part of a phone number, then clears', async () => {
  const [order] = (await getOrders()).orders
  const { user } = renderApp(`/orders?date=${order.collectionDate}`)
  await user.type(await screen.findByLabelText('Mobile number'), `${order.phone.slice(4)}{Enter}`)
  expect(await screen.findByText('1 order found')).toBeVisible()
  expect(within(rows()[0]).getByText(order.id)).toBeVisible()
  expect(screen.getByLabelText('Collection date')).toHaveValue(order.collectionDate)

  await user.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(await screen.findByText('50 orders found')).toBeVisible()
  expect(screen.getByLabelText('Mobile number')).toHaveValue('')
})

test('filters and page are restored from the URL', async () => {
  renderApp('/orders?status=Collected&page=2')
  expect(await screen.findByText(/^Page 2 of/)).toBeVisible()
  expect(screen.getByLabelText('Status')).toHaveValue('Collected')
})

test('moves between pages of ten', async () => {
  const { user } = renderApp('/orders')
  await table()
  expect(rows()).toHaveLength(10)
  const firstId = rows()[0].textContent
  await user.click(screen.getByRole('button', { name: 'Next' }))
  expect(await screen.findByText('Page 2 of 5')).toBeVisible()
  expect(rows()[0].textContent).not.toBe(firstId)
})

test('cancelling asks first, recovers from failure, and restores stock once', async () => {
  const [order] = (await getOrders({ status: 'Confirmed' })).orders
  const stock = async () =>
    (await getItems(order.templeId)).find((item) => item.id === order.lines[0].itemId)!.stock
  const before = await stock()

  const { user } = renderApp('/orders')
  const cancel = await screen.findByRole('button', { name: `Cancel order ${order.id}` })
  await user.click(cancel)
  await user.click(screen.getByRole('button', { name: 'Keep order' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(await stock()).toBe(before)

  await user.click(cancel)
  failNextCalls()
  await user.click(screen.getByRole('button', { name: 'Yes, cancel order' }))
  expect(await within(screen.getByRole('dialog')).findByRole('alert')).toHaveTextContent('could not reach')
  await user.dblClick(screen.getByRole('button', { name: 'Try again' }))

  expect(await screen.findByText(`Order ${order.id} is cancelled.`)).toBeVisible()
  expect(screen.getByRole('status')).toHaveFocus()
  const row = screen.getByText(order.id).closest('tr')!
  expect(within(row).getByText('Cancelled')).toBeVisible()
  await waitFor(() => expect(within(row).queryByRole('button')).toBeNull())
  expect(await stock()).toBe(before + order.lines[0].quantity)
})

test('only confirmed orders offer cancellation', async () => {
  renderApp('/orders')
  await table()
  for (const row of rows()) {
    const confirmed = within(row).queryByText('Confirmed') !== null
    expect(within(row).queryByRole('button') !== null).toBe(confirmed)
  }
})

test('shows an empty result and recovers from a failed load', async () => {
  failNextCalls()
  const { user } = renderApp('/orders?phone=0000000')
  await user.click(await screen.findByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('No orders match these filters')).toBeVisible()
})
