export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 6
}

export const sanitizeInput = (text) => {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

export const validateTicketForm = (formData) => {
  const errors = {}

  if (!formData.name || formData.name.trim().length === 0) {
    errors.name = 'Name is required'
  } else if (formData.name.length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (!formData.email || formData.email.trim().length === 0) {
    errors.email = 'Email is required'
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!formData.message || formData.message.trim().length === 0) {
    errors.message = 'Message is required'
  } else if (formData.message.length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }

  return errors
}

export const validateLoginForm = (email, password) => {
  const errors = {}

  if (!email || email.trim().length === 0) {
    errors.email = 'Email is required'
  } else if (!validateEmail(email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!password || password.length === 0) {
    errors.password = 'Password is required'
  }

  return errors
}

export const validateSettingsForm = (formData) => {
  const errors = {}

  if (formData.name && formData.name.length < 2) {
    errors.name = 'Name must be at least 2 characters'
  }

  if (formData.email && !validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (formData.newPassword && formData.newPassword.length < 6) {
    errors.newPassword = 'Password must be at least 6 characters'
  }

  if (formData.newPassword && formData.confirmPassword !== formData.newPassword) {
    errors.confirmPassword = 'Passwords do not match'
  }

  return errors
}
