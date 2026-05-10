import { apiClient } from '../../app/config/axios'

export const listUsers = async () => {
  const { data } = await apiClient.get('/users')
  return data
}
