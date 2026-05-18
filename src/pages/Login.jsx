import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { validateLoginForm } from '../utils/validation'
import { DEMO_CREDENTIALS } from '../utils/constants'

function Login() {
  const { login, error } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showDemo, setShowDemo] = useState(false)
  const [validationErrors, setValidationErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setValidationErrors({ ...validationErrors, [e.target.name]: '' })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const errors = validateLoginForm(form.email, form.password)
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      return
    }

    setLoading(true)
    const success = login(form.email, form.password)
    if (success) navigate('/')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

        {/* Logo */}
        <div className="text-center mb-8">
          <span className="text-3xl font-bold text-blue-600">⚡ SaasDash</span>
          <p className="text-gray-500 text-sm mt-2">Sign in to your dashboard</p>
        </div>

        {/* Demo Credentials */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg mb-6 text-sm text-blue-700 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowDemo(!showDemo)}
            className="w-full flex items-center justify-between px-3 py-2 font-medium hover:bg-blue-100 transition"
          >
            <span>🔑 Demo Credentials</span>
            <span>{showDemo ? '▲' : '▼'}</span>
          </button>
          {showDemo && (
            <div className="px-3 pb-3">
              <p>Email: <span className="font-mono">{DEMO_CREDENTIALS.email}</span></p>
              <p>Password: <span className="font-mono">{DEMO_CREDENTIALS.password}</span></p>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="admin@saas.com"
              className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                validationErrors.email
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-200 focus:ring-blue-500'
              }`}
            />
            {validationErrors.email && (
              <p className="text-xs text-red-500 mt-1">{validationErrors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                validationErrors.password
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-200 focus:ring-blue-500'
              }`}
            />
            {validationErrors.password && (
              <p className="text-xs text-red-500 mt-1">{validationErrors.password}</p>
            )}
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Sign In →'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default Login