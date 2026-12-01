import { useQuery } from '@tanstack/react-query'
import { getHealth } from './healthApi.js'

export function useHealth() {
  return useQuery({ queryKey: ['health'], queryFn: getHealth })
}
