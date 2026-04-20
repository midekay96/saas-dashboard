import { useUsers } from '../hooks/useUsers'

const roleBadge = {
  Admin: 'bg-purple-100 text-purple-700',
  Editor: 'bg-blue-100 text-blue-700',
  User: 'bg-gray-100 text-gray-600',
}

const avatarColors = [
  'bg-blue-500', 'bg-purple-500', 'bg-green-500',
  'bg-yellow-500', 'bg-red-500', 'bg-pink-500',
]

function SortIcon({ field, sortField, sortDirection }) {
  if (sortField !== field) return <span className="text-gray-300 ml-1">↕</span>
  return <span className="text-blue-500 ml-1">{sortDirection === 'asc' ? '↑' : '↓'}</span>
}

function Users() {
  const {
    users, totalUsers,
    search, setSearch,
    roleFilter, setRoleFilter,
    sortField, sortDirection, handleSort,
    currentPage, setCurrentPage,
    totalPages,
  } = useUsers()

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Users</h1>
        <p className="text-sm text-gray-500 mt-1">{totalUsers} total users found</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); }}
          className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="User">User</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-6 py-4 font-medium text-gray-500">User</th>
              <th
                className="text-left px-6 py-4 font-medium text-gray-500 cursor-pointer hover:text-gray-800 select-none"
                onClick={() => handleSort('role')}
              >
                Role <SortIcon field="role" sortField={sortField} sortDirection={sortDirection} />
              </th>
              <th
                className="text-left px-6 py-4 font-medium text-gray-500 cursor-pointer hover:text-gray-800 select-none"
                onClick={() => handleSort('status')}
              >
                Status <SortIcon field="status" sortField={sortField} sortDirection={sortDirection} />
              </th>
              <th
                className="text-left px-6 py-4 font-medium text-gray-500 cursor-pointer hover:text-gray-800 select-none"
                onClick={() => handleSort('joined')}
              >
                Joined <SortIcon field="joined" sortField={sortField} sortDirection={sortDirection} />
              </th>
              <th className="text-left px-6 py-4 font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {users.map((user, index) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm ${avatarColors[index % avatarColors.length]}`}>
                      {user.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleBadge[user.role]}`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className={`text-sm ${user.status === 'Active' ? 'text-green-600' : 'text-gray-400'}`}>
                      {user.status}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-500">{user.joined}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="text-xs text-blue-500 hover:underline">Edit</button>
                    <button className="text-xs text-red-400 hover:underline">Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Page {currentPage} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 text-sm rounded-lg border ${
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Users