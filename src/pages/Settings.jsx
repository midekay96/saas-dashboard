import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { validateEmail } from '../utils/validation'

function Settings() {
  const { user } = useAuth()
  const { isDark, toggleTheme } = useTheme()

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
  })

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    ticketUpdates: true,
    weeklyReport: false,
    newUsers: true,
  })

  const [saved, setSaved] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  function handleProfileChange(e) {
    setProfile({ ...profile, [e.target.name]: e.target.value })
    setValidationErrors({ ...validationErrors, [e.target.name]: '' })
  }

  function handleSave() {
    const errors = {}

    if (profile.name && profile.name.length < 2) {
      errors.name = 'Name must be at least 2 characters'
    }

    if (profile.email && !validateEmail(profile.email)) {
      errors.email = 'Please enter a valid email address'
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      return
    }

    setValidationErrors({})
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-3xl">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Manage your account and preferences.
        </p>
      </div>

      {/* Profile Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">
          👤 Profile Information
        </h2>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user?.role}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Full Name
            </label>
            <input
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              className={`w-full border dark:bg-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 ${
                validationErrors.name
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
              }`}
            />
            {validationErrors.name && (
              <p className="text-xs text-red-500 mt-1">{validationErrors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email Address
            </label>
            <input
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              className={`w-full border dark:bg-gray-700 dark:text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 ${
                validationErrors.email
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-200 dark:border-gray-600 focus:ring-blue-500'
              }`}
            />
            {validationErrors.email && (
              <p className="text-xs text-red-500 mt-1">{validationErrors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role
            </label>
            <input
              name="role"
              value={profile.role}
              disabled
              className="w-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-400 rounded-lg px-4 py-2 text-sm bg-gray-50 cursor-not-allowed"
            />
          </div>
        </div>
      </div>

      {/* Appearance Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">
          🎨 Appearance
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white">Dark Mode</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Switch between light and dark theme
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-colors flex items-center ${
              isDark ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span className={`absolute w-5 h-5 bg-white rounded-full shadow transition-transform ${
              isDark ? 'translate-x-7' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4">
          🔔 Notification Preferences
        </h2>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => {
            const labels = {
              emailAlerts: { title: 'Email Alerts', desc: 'Receive important alerts via email' },
              ticketUpdates: { title: 'Ticket Updates', desc: 'Get notified when tickets are updated' },
              weeklyReport: { title: 'Weekly Report', desc: 'Receive a weekly summary report' },
              newUsers: { title: 'New User Signups', desc: 'Alert when new users register' },
            }
            return (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800 dark:text-white">
                    {labels[key].title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {labels[key].desc}
                  </p>
                </div>
                <button
                  onClick={() => setNotifications({ ...notifications, [key]: !value })}
                  className={`relative w-14 h-7 rounded-full transition-colors flex items-center ${
                    value ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span className={`absolute w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    value ? 'translate-x-7' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          Save Changes
        </button>
        {saved && (
          <span className="text-sm text-green-500 font-medium">
            ✅ Changes saved successfully!
          </span>
        )}
      </div>

    </div>
  )
}

export default Settings