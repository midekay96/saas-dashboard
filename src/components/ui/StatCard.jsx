function StatCard({ title, value, change, icon, color }) {
  const isPositive = change !== undefined ? change >= 0 : true

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {title}
        </span>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${color}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </span>
        {change !== undefined && (
          <span
            className={`text-sm font-medium ${
              isPositive ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {isPositive ? '▲' : '▼'} {Math.abs(change)}%
          </span>
        )}
      </div>
      {change === undefined && (
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Real-time data from Supabase
        </p>
      )}
    </div>
  )
}

export default StatCard