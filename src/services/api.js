import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_KEY

if (!API_BASE_URL || !SUPABASE_KEY) {
  throw new Error('Missing Supabase credentials. Please check your .env file.')
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${SUPABASE_KEY}`,
    'apikey': SUPABASE_KEY,
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const statsAPI = {
  getStats: () => api.get('/stats?select=*&order=updated_at.desc&limit=1'),
}

export const usersAPI = {
  getUsers: () => api.get('/users?select=*'),
  getUserById: (id) => api.get(`/users?id=eq.${id}`),
  createUser: (data) => api.post('/users', data),
  updateUser: (id, data) => api.patch(`/users?id=eq.${id}`, data),
  deleteUser: (id) => api.delete(`/users?id=eq.${id}`),
}

export const ticketsAPI = {
  getTickets: () => api.get('/tickets?select=*'),
  getTicketById: (id) => api.get(`/tickets?id=eq.${id}`),
  createTicket: (data) => api.post('/tickets', data),
  updateTicket: (id, data) => api.patch(`/tickets?id=eq.${id}`, data),
}

export const analyticsAPI = {
  getAnalytics: () => api.get('/analytics'),
}

export default api
