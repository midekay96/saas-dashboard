import { useState, useEffect } from 'react'
import { ticketsAPI } from '../services/api'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTickets()
  }, [])

  async function fetchTickets() {
    try {
      setLoading(true)
      const response = await ticketsAPI.getTickets()
      setTickets(response.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function submitTicket(formData) {
    setLoading(true)
    setError(null)

    try {
      const ticketData = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        category: 'General',
        priority: 'Medium',
        status: 'Open',
      }

      console.log('📤 Submitting ticket to Supabase:', ticketData)
      const response = await ticketsAPI.createTicket(ticketData)
      console.log('✅ Ticket created:', response.data)

      await fetchTickets()
    } catch (err) {
      console.error('❌ Error submitting ticket:', err)
      setError(`Failed to submit ticket: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  async function resolveTicket(id) {
    try {
      await ticketsAPI.updateTicket(id, { status: 'Resolved' })
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: 'Resolved' } : t))
      )
    } catch (err) {
      setError(err.message)
    }
  }

  return { tickets, loading, error, submitTicket, resolveTicket }
}