import api from './api'

async function index() {
  const response = await api.get('/categories')
  return response.data
}

export { index }
