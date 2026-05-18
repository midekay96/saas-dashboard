import { useState, useEffect } from 'react'
import { analyticsAPI } from '../services/api'

export function useAnalytics() {
  const [revenueData, setRevenueData] = useState([])
  const [userGrowthData, setUserGrowthData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true)
        console.log('📊 Fetching analytics from Supabase...')
        const response = await analyticsAPI.getAnalytics()
        console.log('✅ Analytics response:', response.data)

        if (response.data && response.data.length > 0) {
          setRevenueData(response.data)
          setUserGrowthData(response.data)
        }
      } catch (err) {
        console.error('❌ Error fetching analytics:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [])

  return { revenueData, userGrowthData, loading, error }
}
