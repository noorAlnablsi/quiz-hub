import { apiClient } from '../../app/config/axios'

export const listSubscriptions = async () => {
  const { data } = await apiClient.get('/subscriptions')
  return data
}
