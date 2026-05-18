import StatCard from '../components/ui/StatCard'
import RevenueChart from '../components/charts/RevenueChart'
import UserGrowthChart from '../components/charts/UserGrowthChart'
import { useStats } from '../hooks/useStats'

function Dashboard() {
  const { stats, loading } = useStats()

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      icon: '👥',
      color: 'bg-blue-100',
    },
    {
      title: 'Monthly Revenue',
      value: `$${stats.monthlyRevenue.toLocaleString()}`,
      icon: '💰',
      color: 'bg-green-100',
    },
    {
      title: 'Active Sessions',
      value: stats.activeSessions.toLocaleString(),
      icon: '🟢',
      color: 'bg-purple-100',
    },
    {
      title: 'Churn Rate',
      value: `${stats.churnRate}%`,
      icon: '📉',
      color: 'bg-red-100',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Here's what's happening today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-32 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse"
            />
          ))
        ) : (
          statCards.map((stat) => <StatCard key={stat.title} {...stat} />)
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart />
        <UserGrowthChart />
      </div>
    </div>
  )
}

export default Dashboard