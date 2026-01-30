<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getDatabase } from '../db/database'
import { addToCart } from '../stores/cart'

interface Product {
  id: string
  namepl: string
  nameen: string
  descriptionpl: string
  descriptionen: string
  price: number
  image: string
}

const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n({ useScope: 'global' })
const product = ref<Product | null>(null)
const loading = ref(true)

onMounted(async () => {
  const db = getDatabase()
  const productId = route.params.id as string
  const result = await db.collections.products.findByIds([productId]).exec()

  if (result.size > 0) {
    product.value = result.get(productId) as unknown as Product
  }

  loading.value = false
})

function getProductName(product: Product) {
  return locale.value === 'pl' ? product.namepl : product.nameen
}

function getProductDescription(product: Product) {
  return locale.value === 'pl' ? product.descriptionpl : product.descriptionen
}

function handleAddToCart() {
  if (product.value) {
    addToCart(product.value.id, product.value.price, product.value.namepl, product.value.nameen)
    alert(locale.value === 'pl' ? 'Dodano do koszyka!' : 'Added to cart!')
    router.push('/checkout')
  }
}
</script>

<template>
  <div class="product-detail">
    <div class="back-button-container">
      <button
        class="back-button"
        @click="$router.back()"
      >
        ← {{ t('backToHome') }}
      </button>
    </div>

    <div v-if="loading" class="loading">{{ locale === 'pl' ? 'Ładowanie...' : 'Loading...' }}</div>

    <div v-else-if="product" class="product-content">
      <div class="product-image-container">
        <img
          :src="product.image"
          :alt="getProductName(product)"
          class="product-image"
        />
      </div>

      <div class="product-details">
        <h1>{{ getProductName(product) }}</h1>
        <p class="price">{{ product.price }} zł</p>

        <div class="description">
          <h3>{{ t('description') }}</h3>
          <p>{{ getProductDescription(product) }}</p>
        </div>

        <button
          class="add-to-cart-btn"
          @click="handleAddToCart"
        >
          {{ t('addToCart') }}
        </button>
      </div>
    </div>

    <div v-else class="not-found">
      {{ locale === 'pl' ? 'Produkt nie znaleziony' : 'Product not found' }}
    </div>
  </div>
</template>

<style scoped>
.product-detail {
  min-height: 100vh;
  background-color: #0a0e27;
  padding: 0;
}

.back-button-container {
  position: sticky;
  top: 64px;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  padding: 15px 20px;
  z-index: 50;
  border-bottom: 1px solid #2a2f4a;
}

.back-button {
  display: inline-block;
  padding: 10px 20px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.back-button:hover {
  background-color: #ff8585;
  transform: translateX(-3px);
}

.loading,
.not-found {
  text-align: center;
  padding: 60px 40px;
  font-size: 18px;
  color: #888;
}

.product-content {
  max-width: 1200px;
  margin: 40px auto;
  display: flex;
  gap: 40px;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  border: 1px solid #2a2f4a;
}

.product-image-container {
  flex: 1;
  min-width: 400px;
}

.product-image {
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
}

.product-details {
  flex: 1;
  color: #e0e0e0;
}

.product-details h1 {
  margin-top: 0;
  font-size: 32px;
  color: #ffffff;
}

.price {
  font-size: 28px;
  font-weight: bold;
  color: #ff6b6b;
  margin: 20px 0;
}

.description {
  margin: 30px 0;
  line-height: 1.6;
  color: #b0b0b0;
}

.description h3 {
  color: #ff6b6b;
  margin-top: 0;
}

.add-to-cart-btn {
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

.add-to-cart-btn:hover {
  background-color: #ff8585;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .product-content {
    flex-direction: column;
    margin: 20px auto;
  }

  .product-image-container {
    min-width: auto;
  }

  .product-details h1 {
    font-size: 24px;
  }
}
</style>
