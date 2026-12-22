import { QueryClient } from '@tanstack/react-query'

/** Retries are left to the user, so a failure is shown instead of hidden behind a long wait. */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } },
  })
}
