<script setup lang="ts">
import { computed } from 'vue'
import { cartStore } from './stores/cart'
import { authStore } from './stores/auth'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import CategoryTree from './components/CategoryTree.vue'
import Footer from './components/Footer.vue'

const cartCount = computed(() => {
  return cartStore.items.reduce((total, item) => total + item.quantity, 0)
})
</script>

<template>
  <div id="app">
    <nav class="navbar">
      <div class="navbar-left">
        <router-link to="/" class="nav-home">🛍️ ClothingStore</router-link>
      </div>
      <div class="navbar-center">
        <CategoryTree />
      </div>
      <div class="navbar-right">
        <LanguageSwitcher />
        <router-link v-if="authStore.token" to="/account" class="account-link">
          <span class="account-avatar">{{ authStore.firstname?.[0]?.toUpperCase() ?? '?' }}</span>
          <span class="account-name">{{ authStore.firstname }}</span>
        </router-link>
        <router-link v-else to="/login" class="login-link">Sign In</router-link>
        <router-link to="/checkout" class="cart-link">
          <span class="cart-icon">🛒</span>
          <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
        </router-link>
      </div>
    </nav>

    <div class="app-content">
      <router-view />
    </div>

    <Footer />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu',
    'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #0a0e27;
  color: #e0e0e0;
}

#app {
  min-height: 100vh;
  background-color: #0a0e27;
  display: flex;
  flex-direction: column;
}

.app-content {
  flex: 1;
}

.navbar {
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  color: #e0e0e0;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #2a2f4a;
}

.navbar-left {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  min-width: 200px;
}

.navbar-center {
  flex: 1;
  display: flex;
  justify-content: center;
  margin: 0 30px;
  min-width: 300px;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 30px;
  flex: 0 0 auto;
}

.nav-home {
  font-size: 24px;
  font-weight: bold;
  color: #ff6b6b;
  text-decoration: none;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.nav-home:hover {
  color: #ff8585;
  transform: scale(1.05);
}

.cart-icon {
  position: relative;
}

.cart-link {
  text-decoration: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.cart-icon {
  font-size: 24px;
  display: inline-block;
}

.cart-link:hover .cart-icon {
  transform: scale(1.1);
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.3);
}

.login-link {
  display: inline-block;
  padding: 8px 18px;
  border: 1.5px solid #ff6b6b;
  border-radius: 20px;
  color: #ff6b6b;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.2s;
  white-space: nowrap;
}

.login-link:hover {
  background-color: #ff6b6b;
  color: white;
}

.account-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: opacity 0.2s;
}

.account-link:hover {
  opacity: 0.85;
}

.account-avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #ff6b6b;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: bold;
  flex-shrink: 0;
}

.account-name {
  color: #e0e0e0;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

@media (max-width: 1024px) {
  .navbar-center {
    display: none;
  }

  .navbar {
    justify-content: space-between;
  }
}
</style>
