import { useEffect } from 'react'
import { setupInterceptors } from '../config/interceptors'
import { authStore } from '../../features/auth/store/authStore'

export const AppProviders = ({ children }) => {
  useEffect(() => {
    setupInterceptors({
      onUnauthorized: authStore.logout,
    })
  }, [])

  return children
}
