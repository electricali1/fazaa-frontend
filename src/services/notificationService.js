import api from './api'

async function index() {
  const response = await api.get('/notifications')
  return response.data
}

async function markRead(notificationId) {
  const response = await api.patch(`/notifications/${notificationId}/read`)
  return response.data
}

async function markAllRead() {
  const response = await api.patch('/notifications/read-all')
  return response.data
}

export { index, markRead, markAllRead }
