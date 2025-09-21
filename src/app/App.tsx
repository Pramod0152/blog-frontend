import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { AxiosError } from 'axios'
import { RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import { router } from '@/routes'
import { useAuthStore } from '@/store/authStore'
import { useAuthStateSync } from '@/hooks/useAuthStateSync'

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: (failureCount, error: unknown) => {
        const axiosError = error as AxiosError | undefined
        // Don't retry on 4xx errors except for 408, 429
        const status = axiosError?.response?.status
        if (status && status >= 400 && status < 500) {
          if (status === 408 || status === 429) {
            return failureCount < 2
          }
          return false
        }
        return failureCount < 3
      },
    },
    mutations: {
      retry: false,
    },
  },
})

const AppContent = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth)

  // Ensure auth state is always synced
  useAuthStateSync()

  useEffect(() => {
    // Initialize auth state from localStorage on app start
    initializeAuth()
  }, [initializeAuth])

  return <RouterProvider router={router} />
}

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  )
}

export default App