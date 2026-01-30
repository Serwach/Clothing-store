<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { cartStore, getCartTotal, clearCart } from '../stores/cart'
import { getDatabase } from '../db/database'

const router = useRouter()
const { locale, t } = useI18n({ useScope: 'global' })
const email = ref('')
const address = ref('')
const loading = ref(false)

async function placeOrder() {
  if (!email.value || !address.value) {
    alert(locale.value === 'pl' ? 'Wypełnij wszystkie pola!' : 'Fill all fields!')
    return
  }

  loading.value = true

  try {
    const db = getDatabase()
    const orderId = `order-${Date.now()}`

    await db.collections.orders.insert({
      id: orderId,
      email: email.value,
      address: address.value,
      products: cartStore.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      total: getCartTotal(),
      createdAt: Date.now(),
    })

    clearCart()
    router.push('/order-confirmation')
  } catch (error) {
    console.error('Order error:', error)
    alert(locale.value === 'pl' ? 'Błąd podczas składania zamówienia' : 'Error placing order')
  } finally {
    loading.value = false
  }
}

function removeItem(productId: string) {
  const index = cartStore.items.findIndex((item) => item.productId === productId)
  if (index > -1) {
    cartStore.items.splice(index, 1)
  }
}
</script>

<template>
  <div class="checkout">
    <div class="container">
      <h1>{{ t('checkout') }}</h1>

      <div v-if="cartStore.items.length === 0" class="empty-cart">
        <p>{{ t('emptyCart') }}</p>
        <router-link to="/" class="back-link">{{ t('backToHome') }}</router-link>
      </div>

      <div v-else class="checkout-content">
        <div class="cart-section">
          <h2>{{ locale === 'pl' ? 'Twoje produkty' : 'Your Products' }}</h2>
          <div class="cart-items">
            <div
              v-for="item in cartStore.items"
              :key="item.productId"
              class="cart-item"
            >
              <div class="item-info">
                <h4>{{ locale === 'pl' ? item.namepl : item.nameen }}</h4>
                <p>{{ locale === 'pl' ? 'Ilość' : 'Quantity' }}: {{ item.quantity }}</p>
                <p>{{ locale === 'pl' ? 'Cena' : 'Price' }}: {{ item.price }} zł</p>
                <p class="item-total">{{ locale === 'pl' ? 'Razem' : 'Total' }}: {{ item.price * item.quantity }} zł</p>
              </div>
              <button
                class="remove-btn"
                @click="removeItem(item.productId)"
              >
                {{ locale === 'pl' ? 'Usuń' : 'Remove' }}
              </button>
            </div>
          </div>

          <div class="total-section">
            <h3>{{ t('orderTotal') }}: {{ getCartTotal().toFixed(2) }} zł</h3>
          </div>
        </div>

        <div class="form-section">
          <h2>{{ locale === 'pl' ? 'Dane dostawy' : 'Shipping Information' }}</h2>

          <form @submit.prevent="placeOrder">
            <div class="form-group">
              <label>{{ t('email') }}</label>
              <input
                v-model="email"
                type="email"
                required
                placeholder="your@email.com"
              />
            </div>

            <div class="form-group">
              <label>{{ t('address') }}</label>
              <textarea
                v-model="address"
                required
                rows="4"
                placeholder="Street, City, Postal Code"
              ></textarea>
            </div>

            <button
              type="submit"
              class="place-order-btn"
              :disabled="loading"
            >
              {{ loading ? (locale === 'pl' ? 'Przetwarzanie...' : 'Processing...') : t('placeOrder') }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.checkout {
  min-height: 100vh;
  background-color: #0a0e27;
  padding: 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.checkout h1 {
  text-align: center;
  color: #e0e0e0;
  margin-bottom: 40px;
  margin-top: 0;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border-radius: 8px;
  border: 1px solid #2a2f4a;
}

.empty-cart p {
  font-size: 18px;
  color: #888;
  margin-bottom: 20px;
}

.back-link {
  display: inline-block;
  padding: 10px 20px;
  background-color: #ff6b6b;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: all 0.3s ease;
  font-weight: 500;
}

.back-link:hover {
  background-color: #ff8585;
}

.checkout-content {
  display: flex;
  gap: 30px;
}

.cart-section,
.form-section {
  flex: 1;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  border: 1px solid #2a2f4a;
  color: #e0e0e0;
}

.cart-section h2,
.form-section h2 {
  color: #ff6b6b;
  margin-top: 0;
}

.cart-items {
  margin: 20px 0;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #2a2f4a;
  border-radius: 4px;
  margin-bottom: 10px;
  background-color: rgba(0, 0, 0, 0.2);
}

.item-info h4 {
  margin: 0 0 8px 0;
  color: #ffffff;
}

.item-info p {
  margin: 4px 0;
  color: #b0b0b0;
}

.item-total {
  font-weight: bold;
  color: #ff6b6b;
}

.remove-btn {
  padding: 8px 16px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.remove-btn:hover {
  background-color: #ff8585;
}

.total-section {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #2a2f4a;
  text-align: right;
}

.total-section h3 {
  font-size: 24px;
  color: #ff6b6b;
  margin: 0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #e0e0e0;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #2a2f4a;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
  box-sizing: border-box;
  background-color: #0a0e27;
  color: #e0e0e0;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #666;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #ff6b6b;
  box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
}

.place-order-btn {
  width: 100%;
  padding: 15px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.place-order-btn:hover:not(:disabled) {
  background-color: #ff8585;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}

.place-order-btn:disabled {
  background-color: #444;
  color: #888;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .checkout-content {
    flex-direction: column;
  }
}
</style>
