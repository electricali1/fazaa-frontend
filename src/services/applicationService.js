import api from './api'

async function apply(taskId, applicationData) {
  const response = await api.post(`/tasks/${taskId}/applications`, applicationData)
  return response.data
}

async function forTask(taskId) {
  const response = await api.get(`/tasks/${taskId}/applications`)
  return response.data
}

async function mine() {
  const response = await api.get('/applications/mine')
  return response.data
}

async function update(applicationId, applicationData) {
  const response = await api.put(`/applications/${applicationId}`, applicationData)
  return response.data
}

async function withdraw(applicationId) {
  const response = await api.delete(`/applications/${applicationId}`)
  return response.data
}

async function accept(applicationId) {
  const response = await api.patch(`/applications/${applicationId}/accept`)
  return response.data
}

async function reject(applicationId) {
  const response = await api.patch(`/applications/${applicationId}/reject`)
  return response.data
}

export { apply, forTask, mine, update, withdraw, accept, reject }
