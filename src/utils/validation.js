const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateLoginForm = ({ email, password }) => {
  const errors = {}

  if (!email.trim()) {
    errors.email = 'Email is required.'
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!password.trim()) {
    errors.password = 'Password is required.'
  }

  return errors
}

export const validateDprForm = (formData) => {
  const errors = {}

  if (!formData.projectId) {
    errors.projectId = 'Please select a project.'
  }

  if (!formData.date) {
    errors.date = 'Date is required.'
  }

  if (!formData.weather) {
    errors.weather = 'Please select weather.'
  }

  if (!formData.workDescription.trim()) {
    errors.workDescription = 'Work description is required.'
  }

  if (!formData.workerCount) {
    errors.workerCount = 'Worker count is required.'
  } else if (Number(formData.workerCount) <= 0) {
    errors.workerCount = 'Worker count must be a positive number.'
  }

  if (!formData.images.length) {
    errors.images = 'At least one image is required.'
  }

  if (formData.images.length > 3) {
    errors.images = 'You can upload a maximum of 3 images.'
  }

  return errors
}
