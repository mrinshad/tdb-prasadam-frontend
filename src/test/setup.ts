import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'
import { configureMockApi, resetMockApi } from '../api/mockApi'

beforeEach(() => {
  configureMockApi({ minLatencyMs: 0, maxLatencyMs: 0, failureRate: 0 })
  resetMockApi()
})

afterEach(() => {
  cleanup()
  localStorage.clear()
})
