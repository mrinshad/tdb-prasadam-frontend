import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router'
import { expect, test } from 'vitest'
import { configureMockApi, failNextCalls } from '../api/mockApi'
import App from '../App'
import { createQueryClient } from '../lib/queryClient'
import { renderApp } from '../test/renderApp'

const item = (name: string) => screen.queryByRole('heading', { level: 3, name })

test('selecting a temple shows its own prasadam and is remembered', async () => {
  const { user, unmount } = renderApp()
  await screen.findByRole('heading', { name: 'Prasadam at Sabarimala' })
  expect(await screen.findByRole('heading', { name: 'Aravana' })).toBeVisible()
  expect(item('Palpayasam')).toBeNull()

  await user.click(screen.getByRole('radio', { name: /Vaikom/ }))
  expect(await screen.findByRole('heading', { name: 'Palpayasam' })).toBeVisible()
  expect(item('Aravana')).toBeNull()

  unmount()
  renderApp()
  expect(await screen.findByRole('heading', { name: 'Prasadam at Vaikom' })).toBeVisible()
})

test('searching is case-insensitive and can be cleared when nothing matches', async () => {
  const { user } = renderApp()
  await screen.findByRole('heading', { name: 'Aravana' })
  const search = screen.getByLabelText('Search prasadam')

  await user.type(search, 'ARA')
  expect(item('Aravana')).toBeVisible()
  expect(item('Appam')).toBeNull()

  await user.type(search, 'xyz')
  expect(screen.getByText('Nothing matches “ARAxyz”')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Show all prasadam' }))
  expect(item('Appam')).toBeVisible()
})

test('hides inactive items and keeps out-of-stock items visible', async () => {
  renderApp()
  const laddu = await screen.findByRole('heading', { name: 'Laddu' })
  expect(within(laddu.closest('li')!).getByText('Out of stock')).toBeVisible()
  expect(screen.getByText('Only 4 left')).toBeVisible()
  expect(item('Modakam')).toBeNull()
})

test('a failed load shows an error and recovers on retry', async () => {
  const { user } = renderApp()
  await screen.findByRole('heading', { name: 'Aravana' })

  failNextCalls()
  await user.click(screen.getByRole('radio', { name: /Vaikom/ }))
  expect(await screen.findByRole('alert')).toHaveTextContent('could not reach')

  configureMockApi({ minLatencyMs: 50, maxLatencyMs: 50 })
  await user.click(screen.getByRole('button', { name: 'Try again' }))
  expect(screen.getByRole('status')).toHaveTextContent('Loading prasadam')
  expect(screen.queryByRole('alert')).toBeNull()
  expect(await screen.findByRole('heading', { name: 'Palpayasam' })).toBeVisible()
})

test('the ordering guide stays hidden once dismissed and can be reopened', async () => {
  const { user, unmount } = renderApp()
  await user.click(screen.getByRole('button', { name: 'Hide how to order' }))
  unmount()
  renderApp()
  expect(screen.getByText('Select your prasadam')).not.toBeVisible()
  await user.click(screen.getByRole('button', { name: 'How to order' }))
  expect(screen.getByText('Select your prasadam')).toBeVisible()
})

test('the "How to order" link opens the guide even after it was hidden', async () => {
  const { user } = renderApp()
  await user.click(screen.getByRole('button', { name: 'Hide how to order' }))
  const menu = within(screen.getByRole('navigation', { name: 'Main' }))
  await user.click(menu.getByRole('link', { name: 'How to order' }))
  expect(screen.getByText('Select your prasadam')).toBeVisible()
  expect(screen.getByRole('region', { name: 'How to order' })).toHaveFocus()
})

test('hiding the guide clears its link, so a refresh does not open it again', async () => {
  window.history.replaceState(null, '', '/#how-to-order')
  const user = userEvent.setup()
  render(
    <QueryClientProvider client={createQueryClient()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>,
  )
  await user.click(screen.getByRole('button', { name: 'Hide how to order' }))
  expect(window.location.hash).toBe('')
})

test('the menu closes on Escape and gives focus back to its button', async () => {
  const { user } = renderApp()
  await user.click(screen.getByRole('button', { name: 'Open menu' }))
  await user.tab()
  await user.keyboard('{Escape}')
  const button = screen.getByRole('button', { name: 'Open menu' })
  expect(button).toHaveAttribute('aria-expanded', 'false')
  expect(button).toHaveFocus()
})
