import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'
import { configureMockApi, resetMockApi } from '../api/mockApi'

beforeEach(() => {
  configureMockApi({ minLatencyMs: 0, maxLatencyMs: 0, failureRate: 0 })
  resetMockApi()
})

// Waiting for loaded data can take over the default second on a busy machine.
configure({ asyncUtilTimeout: 4000 })

afterEach(() => {
  cleanup()
  localStorage.clear()
})

window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

// jsdom has the dialog element but not its methods.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  this.open = false
}
