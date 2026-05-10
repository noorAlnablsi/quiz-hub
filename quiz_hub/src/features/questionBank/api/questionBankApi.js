import { apiClient } from '../../app/config/axios'

export const listQuestions = async () => {
  const { data } = await apiClient.get('/question-bank')
  return data
}
