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

export { index }
