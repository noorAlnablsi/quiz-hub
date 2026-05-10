import { useSyncExternalStore } from 'react'

const state = {
  user: null,
  role: null,
  token: localStorage.getItem('quizhub_access_token'),
}

const listeners = new Set()

const emit = () => listeners.forEach((listener) => listener())

export const authStore = {
  subscribe(listener) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  getSnapshot() {
    return state
  },
  login(payload) {
    state.user = payload.user
    state.role = payload.role
    state.token = payload.token
    localStorage.setItem('quizhub_access_token', payload.token)
    emit()
  },
  logout() {
    state.user = null
    state.role = null
    state.token = null
    localStorage.removeItem('quizhub_access_token')
    emit()
  },
}

export const useAuthStore = (selector = (snapshot) => snapshot) =>
  useSyncExternalStore(authStore.subscribe, () => selector(authStore.getSnapshot()))
