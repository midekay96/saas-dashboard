import StatCard from '../components/ui/StatCard'
import RevenueChart from '../components/charts/RevenueChart'
import UserGrowthChart from '../components/charts/UserGrowthChart'

const stats = [
  { title: 'Total Users', value: '24,521', change: 12, icon: '👥', color: 'bg-blue-100' },
  { title: 'Monthly Revenue', value: '$84,200', change: 8.2, icon: '💰', color: 'bg-green-100' },
  { title: 'Active Sessions', value: '1,429', change: -3.1, icon: '🟢', color: 'bg-purple-100' },
  { title: 'Churn Rate', value: '2.4%', change: -0.5, icon: '📉', color: 'bg-red-100' },
]

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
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