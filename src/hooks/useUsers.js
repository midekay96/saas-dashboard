import { useState, useEffect } from 'react'
import { usersAPI } from '../services/api'

export function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await usersAPI.getUsers()
      setUsers(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const deleteUser = async (userId) => {
    try {
      await usersAPI.deleteUser(userId)
      setUsers(users.filter(u => u.id !== userId))
    } catch (err) {
      setError(err.message)
    }
  }

  const updateUser = async (userId, data) => {
    try {
      await usersAPI.updateUser(userId, data)
      setUsers(users.map(u => u.id === userId ? { ...u, ...data } : u))
    } catch (err) {
      setError(err.message)
    }
  }

  return {
    users,
    loading,
    error,
    deleteUser,
    updateUser,
  }
}