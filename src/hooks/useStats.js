import { useState, useEffect } from 'react'
import { statsAPI } from '../services/api'

export function useStats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    monthlyRevenue: 0,
    activeSessions: 0,
    churnRate: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        console.log('🔄 Fetching stats from Supabase...')
        const response = await statsAPI.getStats()
        console.log('✅ Stats response:', response.data)
        if (response.data && response.data.length > 0) {
          const data = response.data[0]
          console.log('📊 Setting stats:', data)
          setStats({
            totalUsers: data.total_users,
            monthlyRevenue: data.monthly_revenue,
            activeSessions: data.active_sessions,
            churnRate: data.churn_rate,
          })
        } else {
          console.log('⚠️ No data returned from Supabase')
        }
      } catch (err) {
        console.error('❌ Error fetching stats:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return { stats, loading, error }
}
