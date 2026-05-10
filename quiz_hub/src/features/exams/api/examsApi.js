import { apiClient } from '../../app/config/axios'

export const listExams = async () => {
  const { data } = await apiClient.get('/exams')
  return data
}
