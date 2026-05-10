import { apiClient } from '../../app/config/axios'

export const getProctoringSession = async (examId) => {
  const { data } = await apiClient.get(`/proctoring/sessions/${examId}`)
  return data
}
