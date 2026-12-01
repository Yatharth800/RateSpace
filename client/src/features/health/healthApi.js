import { apiRequest } from '../../shared/api/apiClient.js'

export function getHealth() {
  return apiRequest('/health')
}
