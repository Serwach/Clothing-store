<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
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
  category: string
}

interface Category {
  id: string
  namepl: string
  nameen: string
}

const route = useRoute()
const router = useRouter()
const { locale } = useI18n({ useScope: 'global' })

const category = ref<Category | null>(null)
const products = ref<Product[]>([])
const loading = ref(true)

const categoryBanners: Record<string, { pl: string; en: string; image: string }> = {
  'cat-1': {
    pl: 'Koszulki - Gra Kolorów',
    en: 'T-Shirts - Color Play',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=400&fit=crop',
  },
  'cat-2': {
    pl: 'Spodnie - Wygoda i Styl',
    en: 'Pants - Comfort & Style',
    image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=1200&h=400&fit=crop',
  },
  'cat-3': {
    pl: 'Kurtki - Szykownie Ciepło',
    en: 'Jackets - Stylishly Warm',
    image: 'https://images.unsplash.com/photo-1591047990366-ebc4c0c9f869?w=1200&h=400&fit=crop',
  },
}

const currentBanner = computed(() => {
  return categoryBanners[route.params.id as string]
})

onMounted(async () => {
  const db = getDatabase()
  const categoryId = route.params.id as string

  // Pobranie kategorii
  const categories = await db.collections.categories.find().exec()
  category.value = categories.find(c => c.id === categoryId) || null

  // Pobranie produktów danej kategorii
  const results = await db.collections.products.find({ selector: { category: categoryId } }).exec()
  products.value = results
  loading.value = false
})

function getProductName(product: Product) {
  return locale.value === 'pl' ? product.namepl : product.nameen
}

function getProductDescription(product: Product) {
  return locale.value === 'pl' ? product.descriptionpl : product.descriptionen
}

function goToProduct(productId: string) {
  router.push({ name: 'product-detail', params: { id: productId } })
}

function handleAddToCart(product: Product) {
  addToCart({
    id: product.id,
    name: getProductName(product),
    price: product.price,
    quantity: 1,
    image: product.image,
  })
}
</script>

<template>
  <div class="category-page">
    <div v-if="currentBanner" class="banner">
      <img 
        :src="currentBanner.image"
        :alt="currentBanner.pl"
        class="banner-image"
      />
      <div class="banner-overlay"></div>
      <div class="banner-text">
        <h2>{{ locale === 'pl' ? currentBanner.pl : currentBanner.en }}</h2>
      </div>
    </div>

    <div class="back-button-container">
      <router-link to="/" class="back-button">← {{ locale === 'pl' ? 'Wróć do domu' : 'Back to Home' }}</router-link>
    </div>

    <main class="content">
      <h1 v-if="category" class="category-title">
        {{ locale === 'pl' ? category.namepl : category.nameen }}
      </h1>

      <div v-if="loading" class="loading">
        {{ locale === 'pl' ? 'Ładowanie produktów...' : 'Loading products...' }}
      </div>

      <div v-else-if="products.length > 0" class="products-grid">
        <div 
          v-for="product in products" 
          :key="product.id"
          class="product-card"
        >
          <div class="product-image" @click="goToProduct(product.id)">
            <img :src="product.image" :alt="getProductName(product)" />
          </div>
          <div class="product-info">
            <h3 class="product-name" @click="goToProduct(product.id)">
              {{ getProductName(product) }}
            </h3>
            <p class="product-description">{{ getProductDescription(product) }}</p>
            <div class="product-footer">
              <span class="product-price">{{ product.price.toFixed(2) }} zł</span>
              <button class="add-to-cart-btn" @click="handleAddToCart(product)">
                {{ locale === 'pl' ? 'Dodaj do koszyka' : 'Add to Cart' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="no-products">
        {{ locale === 'pl' ? 'Brak produktów w tej kategorii' : 'No products in this category' }}
      </div>
    </main>
  </div>
</template>

<style scoped>
.category-page {
  min-height: 100vh;
  background-color: #0a0e27;
}

.banner {
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
  margin-bottom: 40px;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.3) 100%);
}

.banner-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: white;
  z-index: 2;
}

.banner-text h2 {
  font-size: 48px;
  margin: 0;
  text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.7);
  font-weight: bold;
}

.back-button-container {
  position: sticky;
  top: 64px;
  background-color: #1a1f3a;
  padding: 12px 20px;
  z-index: 50;
}

.back-button {
  display: inline-block;
  color: #ff6b6b;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.back-button:hover {
  color: #fff;
  transform: translateX(-5px);
}

.content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px 60px 20px;
}

.category-title {
  color: #e0e0e0;
  margin: 20px 0 40px 0;
  font-size: 32px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.product-card {
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid #2a2f4a;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(255, 107, 107, 0.2);
  border-color: #ff6b6b;
}

.product-image {
  width: 100%;
  height: 250px;
  overflow: hidden;
  cursor: pointer;
  background-color: #0a0e27;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.product-name {
  margin: 0;
  color: #e0e0e0;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: color 0.3s ease;
}

.product-name:hover {
  color: #ff6b6b;
}

.product-description {
  margin: 0;
  color: #b0b0b0;
  font-size: 13px;
  line-height: 1.4;
  flex-grow: 1;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
}

.product-price {
  color: #ff6b6b;
  font-size: 18px;
  font-weight: bold;
}

.add-to-cart-btn {
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.add-to-cart-btn:hover {
  background-color: #ff5252;
  transform: scale(1.05);
}

.loading,
.no-products {
  text-align: center;
  color: #e0e0e0;
  padding: 60px 20px;
  font-size: 18px;
}

@media (max-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .banner-text h2 {
    font-size: 36px;
  }
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .banner {
    height: 250px;
  }

  .banner-text h2 {
    font-size: 24px;
  }

  .category-title {
    font-size: 24px;
  }
}
</style>
