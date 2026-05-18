import { useState } from 'react'
import { useTickets } from '../hooks/useTickets'
import { validateTicketForm, sanitizeInput } from '../utils/validation'

const categoryColors = {
  Billing: 'bg-yellow-100 text-yellow-700',
  Bug: 'bg-red-100 text-red-700',
  Feature: 'bg-blue-100 text-blue-700',
  Account: 'bg-purple-100 text-purple-700',
  General: 'bg-gray-100 text-gray-700',
}

const priorityColors = {
  Critical: 'bg-red-500 text-white',
  High: 'bg-orange-400 text-white',
  Medium: 'bg-yellow-400 text-white',
  Low: 'bg-green-400 text-white',
}

function Tickets() {
  const { tickets, loading, error, submitTicket, resolveTicket } = useTickets()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [validationErrors, setValidationErrors] = useState({})

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setValidationErrors({ ...validationErrors, [e.target.name]: '' })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    const errors = validateTicketForm(form)
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors)
      return
    }

    const sanitizedForm = {
      name: sanitizeInput(form.name),
      email: sanitizeInput(form.email),
      message: sanitizeInput(form.message),
    }

    await submitTicket(sanitizedForm)
    setForm({ name: '', email: '', message: '' })
    setValidationErrors({})
  }

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Support Tickets</h1>
        <p className="text-sm text-gray-500 mt-1">
          Submit your support tickets and we'll get back to you shortly.
        </p>
      </div>

      {/* Submit Form */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-base font-semibold text-gray-800 mb-4">Submit a Ticket</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 ${
                  validationErrors.name
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-200 focus:ring-blue-500'
                }`}
              />
              {validationErrors.name && (
                <p className="text-xs text-red-500 mt-1">{validationErrors.name}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                type="email"
                className={`w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 ${
                  validationErrors.email
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-200 focus:ring-blue-500'
                }`}
              />
              {validationErrors.email && (
                <p className="text-xs text-red-500 mt-1">{validationErrors.email}</p>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your issue..."
              className={`w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 resize-none ${
                validationErrors.message
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-200 focus:ring-blue-500'
              }`}
            />
            {validationErrors.message && (
              <p className="text-xs text-red-500 mt-1">{validationErrors.message}</p>
            )}
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Submitting...' : 'Submit Ticket'}
          </button>
        </form>
      </div>

      {/* Tickets Table */}
      {tickets.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-800">
              All Tickets ({tickets.length})
            </h2>
          </div>
          <div className="divide-y divide-gray-50">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-sm font-medium text-gray-900">{ticket.name}</span>
                      <span className="text-xs text-gray-400">{ticket.email}</span>
                      <span className="text-xs text-gray-300">•</span>
                      <span className="text-xs text-gray-400">{ticket.createdAt}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{ticket.message}</p>
                  </div>

                  {/* Right side badges + actions */}
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoryColors[ticket.category] || categoryColors.General}`}>
                        {ticket.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[ticket.priority] || priorityColors.Medium}`}>
                        {ticket.priority}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${ticket.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                        {ticket.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {ticket.status === 'Open' && (
                        <button
                          onClick={() => resolveTicket(ticket.id)}
                          className="text-xs text-green-500 hover:underline"
                        >
                          Resolve
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {tickets.length === 0 && (
        <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
          <p className="text-4xl mb-3">🎫</p>
          <p className="text-gray-500 text-sm">No tickets yet. Submit one above.</p>
        </div>
      )}

    </div>
  )
}

export default Tickets