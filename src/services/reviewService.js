import api from './api'

async function forUser(userId) {
  const response = await api.get(`/users/${userId}/reviews`)
  return response.data
}

async function create(taskId, reviewData) {
  const response = await api.post(`/tasks/${taskId}/reviews`, reviewData)
  return response.data
}

export { forUser, create }
