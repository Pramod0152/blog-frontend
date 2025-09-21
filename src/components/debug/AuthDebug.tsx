import { useAuthStore } from '@/store/authStore'
import { useAuth } from '@/hooks/useAuth'

/**
 * Debug component to check authentication state
 * This component shows the raw values from both the auth store and useAuth hook
 */
const AuthDebug = () => {
    const authStore = useAuthStore()
    const authHook = useAuth()

    const storedToken = localStorage.getItem('accessToken')
    const storedRefreshToken = localStorage.getItem('refreshToken')

    const handleTestAuth = () => {
        console.log('=== AUTH DEBUG TEST ===')
        console.log('Store state:', {
            isAuthenticated: authStore.isAuthenticated,
            accessToken: authStore.accessToken,
            user: authStore.user
        })
        console.log('Hook state:', {
            isAuthenticated: authHook.isAuthenticated,
            user: authHook.user
        })
        console.log('localStorage:', {
            accessToken: storedToken,
            refreshToken: storedRefreshToken
        })
    }

    const handleTestLogin = async () => {
        try {
            console.log('=== TESTING LOGIN ===')
            await authHook.login({
                email: 'pramod@gmail.com',
                password: 'pramod123'
            })
            console.log('Login completed')
        } catch (error) {
            console.error('Login failed:', error)
        }
    }

    return (
        <div className="fixed bottom-4 right-4 bg-black bg-opacity-80 text-white p-4 rounded-lg text-xs font-mono max-w-sm">
            <h3 className="font-bold mb-2">🐛 Auth Debug</h3>

            <div className="space-y-1">
                <p><strong>Store State:</strong></p>
                <p>• isAuthenticated: {String(authStore.isAuthenticated)}</p>
                <p>• accessToken: {authStore.accessToken ? 'EXISTS' : 'NULL'}</p>
                <p>• user: {authStore.user ? 'EXISTS' : 'NULL'}</p>

                <p><strong>Hook State:</strong></p>
                <p>• isAuthenticated: {String(authHook.isAuthenticated)}</p>
                <p>• user: {authHook.user ? 'EXISTS' : 'NULL'}</p>

                <p><strong>localStorage:</strong></p>
                <p>• accessToken: {storedToken ? 'EXISTS' : 'NULL'}</p>
                <p>• refreshToken: {storedRefreshToken ? 'EXISTS' : 'NULL'}</p>

                <div className="flex gap-1 mt-2">
                    <button
                        onClick={() => authStore.initializeAuth()}
                        className="bg-blue-600 px-2 py-1 rounded text-xs"
                    >
                        Re-init
                    </button>
                    <button
                        onClick={handleTestAuth}
                        className="bg-green-600 px-2 py-1 rounded text-xs"
                    >
                        Log State
                    </button>
                    <button
                        onClick={handleTestLogin}
                        className="bg-purple-600 px-2 py-1 rounded text-xs"
                    >
                        Test Login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AuthDebug