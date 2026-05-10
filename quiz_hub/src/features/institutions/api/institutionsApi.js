import { apiClient } from '../../app/config/axios'

export const listInstitutions = async () => {
  const { data } = await apiClient.get('/institutions')
  return data
}
