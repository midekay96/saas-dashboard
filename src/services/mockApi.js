import { mockUsers } from './mockUsers'

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export const mockStatsAPI = {
  getStats: async () => {
    await delay(300)
    return {
      data: {
        totalUsers: 24521,
        monthlyRevenue: 84200,
        activeSessions: 1429,
        churnRate: 2.4,
        trend: {
          users: 12,
          revenue: 8.2,
          sessions: -3.1,
          churn: -0.5,
        },
      },
    }
  },
}

export const mockUsersAPI = {
  getUsers: async (page = 1, limit = 10, filter = '') => {
    await delay(400)

    let filtered = mockUsers

    if (filter) {
      filtered = mockUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(filter.toLowerCase()) ||
          user.email.toLowerCase().includes(filter.toLowerCase())
      )
    }

    const start = (page - 1) * limit
    const end = start + limit
    const paginatedUsers = filtered.slice(start, end)

    return {
      data: {
        users: paginatedUsers,
        total: filtered.length,
        page,
        limit,
        pages: Math.ceil(filtered.length / limit),
      },
    }
  },

  getUserById: async (id) => {
    await delay(200)
    const user = mockUsers.find((u) => u.id === parseInt(id))
    return { data: user }
  },

  updateUser: async (id, data) => {
    await delay(300)
    const user = mockUsers.find((u) => u.id === parseInt(id))
    if (user) {
      Object.assign(user, data)
    }
    return { data: user }
  },

  deleteUser: async (id) => {
    await delay(300)
    const index = mockUsers.findIndex((u) => u.id === parseInt(id))
    if (index > -1) {
      mockUsers.splice(index, 1)
    }
    return { data: { success: true } }
  },
}

export const mockTicketsAPI = {
  getTickets: async () => {
    await delay(400)
    return {
      data: {
        tickets: [
          {
            id: 1,
            name: 'Sarah Johnson',
            email: 'sarah@example.com',
            message: 'Cannot access my account',
            category: 'Account',
            priority: 'High',
            status: 'Open',
            suggestedReply: 'We are investigating this issue...',
            createdAt: new Date().toLocaleDateString(),
          },
          {
            id: 2,
            name: 'John Doe',
            email: 'john@example.com',
            message: 'Feature request for export functionality',
            category: 'Feature',
            priority: 'Medium',
            status: 'Open',
            suggestedReply: 'Thank you for your suggestion...',
            createdAt: new Date().toLocaleDateString(),
          },
        ],
      },
    }
  },

  updateTicket: async (id, data) => {
    await delay(300)
    return { data: { success: true, id, ...data } }
  },
}

export const mockAnalyticsAPI = {
  getAnalytics: async () => {
    await delay(500)
    return {
      data: {
        revenueData: [
          { month: 'Jan', revenue: 65000, target: 70000 },
          { month: 'Feb', revenue: 72000, target: 72000 },
          { month: 'Mar', revenue: 68000, target: 75000 },
          { month: 'Apr', revenue: 84200, target: 80000 },
        ],
        userGrowthData: [
          { month: 'Jan', users: 18000, activeUsers: 12000 },
          { month: 'Feb', users: 19500, activeUsers: 13200 },
          { month: 'Mar', users: 21500, activeUsers: 14800 },
          { month: 'Apr', users: 24521, activeUsers: 16900 },
        ],
      },
    }
  },
}
