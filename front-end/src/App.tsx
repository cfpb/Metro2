import ErrorComponent from '@src/components/Error/ErrorComponent'
import NotFoundMessage from '@src/components/Error/NotFound'
import Loader from '@src/components/Loader/Loader'
import WarningModal from '@src/components/Modal/WarningModal'
import { useUIStore } from '@src/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import queryString from 'query-string'
import type { ReactElement } from 'react'

import { stringifySearchParams } from '@src/utils/customStringify'
import './App.scss'
import routeTree from './router'

// React-Query setup
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false
    }
  }
})

// Create a new router instance
const router = createRouter({
  routeTree,
  context: {
    queryClient,
    store: useUIStore
  },
  // delay before showing pending component
  defaultPendingMs: 0,
  defaultPendingComponent: Loader,
  defaultErrorComponent: ErrorComponent,
  stringifySearch: stringifySearchParams,
  parseSearch: (search: string) =>
    queryString.parse(search, { arrayFormat: 'comma' }),
  getScrollRestorationKey: location => location.pathname,
  defaultNotFoundComponent: NotFoundMessage
})

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export default function App(): ReactElement {
  return (
    <>
      <WarningModal />
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </>
  )
}
