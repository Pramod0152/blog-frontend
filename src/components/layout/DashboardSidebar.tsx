import { Link, useLocation } from 'react-router-dom'
import { Home, FileText, Settings, User } from 'lucide-react'

const DashboardSidebar = () => {
  const location = useLocation()

  const navigation = [
    { name: 'Overview', href: '/dashboard', icon: Home },
    { name: 'Posts', href: '/dashboard/posts', icon: FileText },
    { name: 'Profile', href: '/dashboard/profile', icon: User },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    { name: 'Insights', href: '/dashboard/insights', icon: Settings },
  ]

  return (
    <div className="w-64 bg-white shadow-sm border-r">
      <div className="p-6">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium ${isActive
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default DashboardSidebar