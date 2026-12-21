import api from './api'

async function index(filters = {}) {
  const params = {}

  for (const key in filters) {
    if (filters[key]) {
      params[key] = filters[key]
    }
  }

  const response = await api.get('/tasks', { params })
  return response.data
}

async function show(taskId) {
  const response = await api.get(`/tasks/${taskId}`)
  return response.data
}

async function mine() {
  const response = await api.get('/tasks/mine')
  return response.data
}

async function create(taskData) {
  const response = await api.post('/tasks', taskData)
  return response.data
}

async function update(taskId, taskData) {
  const response = await api.put(`/tasks/${taskId}`, taskData)
  return response.data
}

async function deleteTask(taskId) {
  const response = await api.delete(`/tasks/${taskId}`)
  return response.data
}

async function markDone(taskId) {
  const response = await api.patch(`/tasks/${taskId}/done`)
  return response.data
}

export { index, show, mine, create, update, deleteTask, markDone }
