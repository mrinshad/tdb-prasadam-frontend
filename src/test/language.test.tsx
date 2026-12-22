import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderApp } from './renderApp'

test('Malayalam survives reload and changing language preserves cart and form entries', async () => {
  const { user, unmount } = renderApp()
  await user.click(screen.getByRole('button', { name: 'മലയാളം' }))
  expect(document.documentElement.lang).toBe('ml')
  await user.click(await screen.findByRole('button', { name: 'അരവണ കാർട്ടിൽ ചേർക്കുക' }))
  unmount()

  const next = renderApp('/checkout')
  const field = await screen.findByLabelText('ഭക്തന്റെ പേര്')
  await next.user.type(field, 'Sample')
  await next.user.click(screen.getByRole('button', { name: 'ഓർഡർ ഉറപ്പാക്കുക' }))
  expect(screen.getByText('പ്രസാദം വാങ്ങുന്ന കൗണ്ടർ തിരഞ്ഞെടുക്കുക.')).toBeVisible()
  await next.user.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByLabelText('Devotee name')).toHaveValue('Sample')
  expect(screen.getByRole('link', { name: 'My cart (1)' })).toBeVisible()
})
