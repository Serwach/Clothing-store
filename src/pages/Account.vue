<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { authStore, clearAuth } from '../stores/auth'
import { getCustomerOrders, type MagentoOrder } from '../api/magento'

const router = useRouter()

const activeTab = ref<'orders'>('orders')
const magentoOrders = ref<MagentoOrder[]>([])
const localOrders = ref<any[]>([])
const loadingOrders = ref(true)

const allOrders = computed(() => [
  ...magentoOrders.value.map((o) => ({
    id: o.number,
    date: new Date(o.order_date).toLocaleDateString(),
    status: o.status,
    total: `${o.total.grand_total.value.toFixed(2)} ${o.total.grand_total.currency}`,
    items: o.items.map((i) => `${i.product_name} × ${i.quantity_ordered}`),
    source: 'Magento',
  })),
  ...localOrders.value.map((o) => ({
    id: o.id,
    date: new Date(o.createdAt).toLocaleDateString(),
    status: 'Pending',
    total: `${o.total.toFixed(2)} PLN`,
    items: o.products.map((p: any) => `${p.productId} × ${p.quantity}`),
    source: 'Local',
  })),
])

onMounted(async () => {
  if (!authStore.token) {
    router.push('/login')
    return
  }
  const saved = localStorage.getItem('orders')
  if (saved) localOrders.value = JSON.parse(saved)

  magentoOrders.value = await getCustomerOrders(authStore.token)
  loadingOrders.value = false
})

function logout() {
  clearAuth()
  router.push('/')
}
</script>

<template>
  <div class="account-page">
    <div class="account-layout">
      <!-- Left sidebar -->
      <aside class="sidebar">
        <div class="user-info">
          <div class="avatar">{{ authStore.firstname?.[0]?.toUpperCase() ?? '?' }}</div>
          <div>
            <p class="user-name">{{ authStore.firstname }} {{ authStore.lastname }}</p>
            <p class="user-email">{{ authStore.email }}</p>
          </div>
        </div>

        <nav class="sidebar-nav">
          <button
            class="nav-item"
            :class="{ active: activeTab === 'orders' }"
            @click="activeTab = 'orders'"
          >
            📦 My Orders
          </button>
        </nav>

        <button class="logout-btn" @click="logout">Sign Out</button>
      </aside>

      <!-- Main content -->
      <main class="account-content">
        <!-- Orders tab -->
        <div v-if="activeTab === 'orders'">
          <h2>My Orders</h2>

          <div v-if="loadingOrders" class="loading">Loading orders...</div>

          <div v-else-if="allOrders.length === 0" class="empty-state">
            <p>You haven't placed any orders yet.</p>
            <router-link to="/" class="shop-link">Start shopping</router-link>
          </div>

          <div v-else class="orders-list">
            <div v-for="order in allOrders" :key="order.id" class="order-card">
              <div class="order-header">
                <div>
                  <span class="order-id">#{{ order.id }}</span>
                  <span class="order-source">{{ order.source }}</span>
                </div>
                <div class="order-meta">
                  <span class="order-date">{{ order.date }}</span>
                  <span class="order-status" :class="order.status.toLowerCase().replace(/\s/g, '-')">
                    {{ order.status }}
                  </span>
                </div>
              </div>

              <ul class="order-items">
                <li v-for="item in order.items" :key="item">{{ item }}</li>
              </ul>

              <div class="order-footer">
                <span class="order-total">Total: {{ order.total }}</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.account-page {
  min-height: 100vh;
  background-color: #0a0e27;
  padding: 30px 20px;
}

.account-layout {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 30px;
  align-items: flex-start;
}

/* Sidebar */
.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border: 1px solid #2a2f4a;
  border-radius: 12px;
  padding: 24px;
  position: sticky;
  top: 90px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid #2a2f4a;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #ff6b6b;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  flex-shrink: 0;
}

.user-name {
  margin: 0 0 4px 0;
  color: #ffffff;
  font-weight: 600;
  font-size: 15px;
}

.user-email {
  margin: 0;
  color: #888;
  font-size: 12px;
  word-break: break-all;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 28px;
}

.nav-item {
  width: 100%;
  text-align: left;
  padding: 12px 16px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: #b0b0b0;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-item:hover {
  background-color: rgba(255, 107, 107, 0.08);
  color: #ffffff;
}

.nav-item.active {
  background-color: rgba(255, 107, 107, 0.15);
  color: #ff6b6b;
  font-weight: 600;
}

.logout-btn {
  width: 100%;
  padding: 10px;
  background: transparent;
  border: 1px solid #2a2f4a;
  border-radius: 8px;
  color: #888;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}

/* Main content */
.account-content {
  flex: 1;
  min-width: 0;
}

.account-content h2 {
  color: #ffffff;
  margin: 0 0 24px 0;
  font-size: 24px;
}

.loading {
  color: #888;
  padding: 40px;
  text-align: center;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border: 1px solid #2a2f4a;
  border-radius: 12px;
}

.empty-state p {
  color: #888;
  margin-bottom: 20px;
}

.shop-link {
  display: inline-block;
  padding: 10px 24px;
  background-color: #ff6b6b;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.2s;
}

.shop-link:hover {
  background-color: #ff8585;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-card {
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border: 1px solid #2a2f4a;
  border-radius: 10px;
  padding: 20px;
  transition: border-color 0.2s;
}

.order-card:hover {
  border-color: #ff6b6b;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14px;
  flex-wrap: wrap;
  gap: 8px;
}

.order-id {
  color: #ffffff;
  font-weight: 600;
  font-size: 15px;
}

.order-source {
  display: inline-block;
  margin-left: 10px;
  padding: 2px 8px;
  background-color: rgba(255, 107, 107, 0.15);
  color: #ff6b6b;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}

.order-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.order-date {
  color: #888;
  font-size: 13px;
}

.order-status {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  background-color: rgba(255, 107, 107, 0.15);
  color: #ff6b6b;
}

.order-items {
  list-style: none;
  padding: 0;
  margin: 0 0 14px 0;
  border-top: 1px solid #2a2f4a;
  padding-top: 14px;
}

.order-items li {
  color: #b0b0b0;
  font-size: 13px;
  padding: 4px 0;
}

.order-footer {
  border-top: 1px solid #2a2f4a;
  padding-top: 14px;
}

.order-total {
  color: #ff6b6b;
  font-weight: bold;
  font-size: 16px;
}

@media (max-width: 768px) {
  .account-layout {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    position: static;
  }
}
</style>
