import { useState } from 'react'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function submitTicket(formData) {
    setLoading(true)
    setError(null)

    try {
      // Debug: confirm the URL is being read from .env
      console.log('Webhook URL:', import.meta.env.VITE_N8N_WEBHOOK_URL)

      const response = await fetch(import.meta.env.VITE_N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',  // fixes ngrok browser block
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          submittedAt: new Date().toISOString(),
        }),
      })

      // Debug: log the raw response status
      console.log('Response status:', response.status)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Webhook error response:', errorText)
        throw new Error(`Webhook failed with status ${response.status}`)
      }

      const aiResult = await response.json()

      // Debug: log what Gemini returned
      console.log('AI Result:', aiResult)

      const newTicket = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        category: aiResult.category || 'General',
        priority: aiResult.priority || 'Medium',
        suggestedReply: aiResult.suggestedReply || 'No reply generated.',
        status: 'Open',
        createdAt: new Date().toLocaleDateString(),
      }

      setTickets((prev) => [newTicket, ...prev])
    } catch (err) {
      // Debug: log the exact error
      console.error('Submit ticket error:', err.message)
      setError(`Failed to submit ticket: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  function resolveTicket(id) {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Resolved' } : t))
    )
  }

  return { tickets, loading, error, submitTicket, resolveTicket }
}