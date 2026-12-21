import api from './api'

async function show(userId) {
  const response = await api.get(`/users/${userId}`)
  return response.data
}

async function update(userId, profileData) {
  const response = await api.put(`/users/${userId}`, profileData)
  return response.data
}

export { show, update }
