import { useState } from 'react'
import { loginRequest } from '../api/authApi'
import { authStore } from '../store/authStore'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      const response = await loginRequest({ email, password })
      authStore.login(response)
    } catch {
      setError('Unable to login. Please check your credentials.')
    }
  }

  return (
    <form onSubmit={onSubmit} aria-label='Login form'>
      <h1>Sign in</h1>
      <label htmlFor='email'>Email</label>
      <input id='email' type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
      <label htmlFor='password'>Password</label>
      <input id='password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
      {error && <p role='alert'>{error}</p>}
      <button type='submit'>Login</button>
    </form>
  )
}
