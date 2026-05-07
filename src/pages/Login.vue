<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { loginCustomer, getCustomerInfo } from '../api/magento'
import { setAuth } from '../stores/auth'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  if (!email.value || !password.value) {
    error.value = 'Please fill in all fields.'
    return
  }

  loading.value = true
  error.value = ''

  try {
    const token = await loginCustomer(email.value, password.value)
    const info = await getCustomerInfo(token)
    setAuth(token, info?.email ?? email.value, info?.firstname ?? '', info?.lastname ?? '')
    router.push('/account')
  } catch (e: any) {
    error.value = e.message ?? 'Login failed. Check your credentials.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Sign In</h1>

      <div v-if="error" class="error-message">{{ error }}</div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="your@email.com" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="••••••••" required />
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <p class="switch-link">
        Don't have an account?
        <router-link to="/register">Create one</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  background-color: #0a0e27;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.auth-card {
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border: 1px solid #2a2f4a;
  border-radius: 12px;
  padding: 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

.auth-card h1 {
  margin: 0 0 30px 0;
  color: #ffffff;
  font-size: 28px;
  text-align: center;
}

.error-message {
  background-color: rgba(255, 107, 107, 0.15);
  border: 1px solid #ff6b6b;
  color: #ff6b6b;
  padding: 12px;
  border-radius: 6px;
  margin-bottom: 20px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #e0e0e0;
  font-weight: 500;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 12px;
  background-color: #0a0e27;
  border: 1px solid #2a2f4a;
  border-radius: 6px;
  color: #e0e0e0;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #ff6b6b;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

.form-group input::placeholder {
  color: #555;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 8px;
}

.submit-btn:hover:not(:disabled) {
  background-color: #ff8585;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

.submit-btn:disabled {
  background-color: #444;
  color: #888;
  cursor: not-allowed;
}

.switch-link {
  text-align: center;
  margin-top: 24px;
  color: #888;
  font-size: 14px;
}

.switch-link a {
  color: #ff6b6b;
  text-decoration: none;
  font-weight: 500;
}

.switch-link a:hover {
  text-decoration: underline;
}
</style>
