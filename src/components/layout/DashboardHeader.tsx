import { useAuth } from '@/hooks/useAuth'

const DashboardHeader = () => {
  const { user, logout } = useAuth()
  const displayName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || user.email
    : 'Guest'

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-700">Welcome, {displayName}</span>
            <button
              onClick={() => logout()}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader