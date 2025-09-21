import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useAuthStateSync } from '@/hooks/useAuthStateSync'

const FallbackLoader = () => (
  <div className="flex items-center justify-center min-h-[40vh]">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
  </div>
)

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  // Keep store in sync; may update auth state on mount/focus
  const { accessToken } = useAuthStateSync()

  // If already authenticated, render children
  if (isAuthenticated) return <>{children}</>

  // Check token synchronously to avoid redirect flicker before sync completes
  const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('accessToken')

  if (hasToken || accessToken) {
    // We're likely restoring a session; show a small loader while the store syncs
    return <FallbackLoader />
  }

  // No session -> redirect to login with return url
  return <Navigate to="/auth/login" state={{ from: location }} replace />
}

export default ProtectedRoute