import { apiClient } from './axios'

export const setupInterceptors = ({ onUnauthorized }) => {
  apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('quizhub_access_token')

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  })

  apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error?.response?.status === 401 && typeof onUnauthorized === 'function') {
        onUnauthorized()
      }

      return Promise.reject(error)
    },
  )
}
