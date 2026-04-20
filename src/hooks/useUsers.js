import { useState, useMemo } from 'react'
import { mockUsers } from '../services/mockUsers'

export function useUsers() {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [sortField, setSortField] = useState('name')
  const [sortDirection, setSortDirection] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const usersPerPage = 5

  function handleSort(field) {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const filteredUsers = useMemo(() => {
    return mockUsers
      .filter((user) => {
        const matchesSearch =
          user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.email.toLowerCase().includes(search.toLowerCase())
        const matchesRole = roleFilter === 'All' || user.role === roleFilter
        return matchesSearch && matchesRole
      })
      .sort((a, b) => {
        const valA = a[sortField]?.toLowerCase()
        const valB = b[sortField]?.toLowerCase()
        if (valA < valB) return sortDirection === 'asc' ? -1 : 1
        if (valA > valB) return sortDirection === 'asc' ? 1 : -1
        return 0
      })
  }, [search, roleFilter, sortField, sortDirection])

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage)
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  )

  return {
    users: paginatedUsers,
    totalUsers: filteredUsers.length,
    search, setSearch,
    roleFilter, setRoleFilter,
    sortField, sortDirection, handleSort,
    currentPage, setCurrentPage,
    totalPages,
  }
}