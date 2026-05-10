import { useMemo } from 'react'
import { useAuthStore } from '../store/authStore'

export const useAuth = () => {
  const snapshot = useAuthStore()

  return useMemo(
    () => ({
      ...snapshot,
      isAuthenticated: Boolean(snapshot.token),
    }),
    [snapshot],
  )
}
