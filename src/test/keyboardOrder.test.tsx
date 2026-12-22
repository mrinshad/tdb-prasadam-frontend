import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { getOrders } from '../api/mockApi'
import { renderApp } from './renderApp'

test('an order can be placed with the keyboard alone', async () => {
  const { user } = renderApp()
  await screen.findByRole('button', { name: 'Add to cart: Aravana' })

  async function tabTo(element: HTMLElement) {
    for (let presses = 0; presses < 60 && document.activeElement !== element; presses += 1) {
      await user.tab()
    }
    expect(element).toHaveFocus()
  }

  await user.tab()
  expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveFocus()

  await tabTo(screen.getByRole('button', { name: 'Add to cart: Aravana' }))
  await user.keyboard('{Enter}')
  // Focus stays on the same control, so pressing again adds another.
  expect(screen.getByRole('button', { name: 'Add one more Aravana' })).toHaveFocus()
  await user.keyboard(' ')
  expect(screen.getByText('2 in cart')).toBeVisible()

  await tabTo(screen.getByRole('link', { name: 'View cart and order' }))
  await user.keyboard('{Enter}')
  expect(screen.getByRole('main')).toHaveFocus()
  expect(document.title).toBe('My cart | TDB Prasadam')

  await tabTo(await screen.findByLabelText('Devotee name'))
  await user.keyboard('Test Devotee')
  await user.tab()
  expect(screen.getByLabelText('Mobile number')).toHaveFocus()
  await user.keyboard('9876543210')
  await screen.findByRole('option', { name: 'Counter 3, Pamba' })
  await user.tab()
  const counter = screen.getByLabelText('Collection counter')
  expect(counter).toHaveFocus()
  // jsdom does not change a select from key presses, so the choice itself is simulated.
  await user.selectOptions(counter, 'Counter 3, Pamba')
  await user.tab()
  expect(screen.getByLabelText('Collection date')).toHaveFocus()
  await user.tab()
  expect(screen.getByRole('button', { name: 'Place order' })).toHaveFocus()
  await user.keyboard('{Enter}')

  expect(await screen.findByRole('heading', { name: 'Your order is confirmed' })).toBeVisible()
  expect(screen.getByRole('main')).toHaveFocus()
  expect((await getOrders()).total).toBe(51)
})
