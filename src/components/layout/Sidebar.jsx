import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { label: 'Dashboard', path: '/', icon: '📊' },
  { label: 'Users', path: '/users', icon: '👥' },
  { label: 'Analytics', path: '/analytics', icon: '📈' },
  { label: 'Tickets', path: '/tickets', icon: '🎫' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
]

function Sidebar() {
  const { user } = useAuth()

  return (
    <aside className="w-64 min-h-screen bg-gray-900 dark:bg-gray-950 text-white flex flex-col transition-colors">

      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-700 dark:border-gray-800">
        <span className="text-xl font-bold text-blue-400">⚡ SaasDash</span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom User Info */}
      <div className="p-4 border-t border-gray-700 dark:border-gray-800">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div>
            <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">{user?.email || 'user@example.com'}</p>
          </div>
        </div>
      </div>

    </aside>
  )
}

export default Sidebar