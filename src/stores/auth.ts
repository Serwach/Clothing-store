import { reactive } from 'vue'

interface AuthState {
  token: string | null
  email: string | null
  firstname: string | null
  lastname: string | null
}

export const authStore = reactive<AuthState>({
  token: null,
  email: null,
  firstname: null,
  lastname: null,
})

export function loadAuth() {
  const saved = localStorage.getItem('auth')
  if (saved) {
    const data = JSON.parse(saved)
    authStore.token = data.token
    authStore.email = data.email
    authStore.firstname = data.firstname
    authStore.lastname = data.lastname
  }
}

export function setAuth(token: string, email: string, firstname: string, lastname: string) {
  authStore.token = token
  authStore.email = email
  authStore.firstname = firstname
  authStore.lastname = lastname
  localStorage.setItem('auth', JSON.stringify({ token, email, firstname, lastname }))
}

export function clearAuth() {
  authStore.token = null
  authStore.email = null
  authStore.firstname = null
  authStore.lastname = null
  localStorage.removeItem('auth')
}

export function isLoggedIn() {
  return !!authStore.token
}
