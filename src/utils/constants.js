export const DEMO_CREDENTIALS = {
  email: 'admin@saas.com',
  password: 'admin123',
}

export const TICKET_CATEGORIES = [
  'Billing',
  'Bug',
  'Feature',
  'Account',
  'General',
]

export const TICKET_PRIORITIES = [
  'Critical',
  'High',
  'Medium',
  'Low',
]

export const TICKET_STATUSES = [
  'Open',
  'In Progress',
  'Resolved',
  'Closed',
]

export const USER_ROLES = [
  'Admin',
  'User',
  'Moderator',
]

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZES: [5, 10, 20, 50],
}

export const API_ENDPOINTS = {
  STATS: '/api/stats',
  USERS: '/api/users',
  TICKETS: '/api/tickets',
  ANALYTICS: '/api/analytics',
}

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  INVALID_FORM: 'Please fix the errors below.',
  REQUIRED_FIELD: 'This field is required.',
}

export const SUCCESS_MESSAGES = {
  TICKET_SUBMITTED: 'Ticket submitted successfully!',
  SETTINGS_SAVED: 'Settings saved successfully!',
  USER_DELETED: 'User deleted successfully!',
  USER_UPDATED: 'User updated successfully!',
}
