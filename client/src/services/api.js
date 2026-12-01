import { apiRequest } from '../shared/api/apiClient.js'

export function checkServerHealth() {
  return apiRequest('/health')
}
