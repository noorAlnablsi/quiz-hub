import { apiClient } from '../../app/config/axios'

export const getAnalyticsOverview = async () => {
  const { data } = await apiClient.get('/analytics/overview')
  return data
}
