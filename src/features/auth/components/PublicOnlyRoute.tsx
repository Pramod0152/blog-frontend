import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useAuthStateSync } from '@/hooks/useAuthStateSync'

interface PublicOnlyRouteProps {
    children: React.ReactNode
    redirectTo?: string
}

const PublicOnlyRoute = ({ children, redirectTo = '/dashboard' }: PublicOnlyRouteProps) => {
    const { isAuthenticated } = useAuth()
    const location = useLocation()
    const { accessToken } = useAuthStateSync()

    if (isAuthenticated) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />
    }

    // If token exists but store not yet updated, avoid flashing auth forms
    const hasToken = typeof window !== 'undefined' && !!localStorage.getItem('accessToken')
    if (hasToken || accessToken) {
        return null
    }

    return <>{children}</>
}

export default PublicOnlyRoute
