<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getCategories, getProducts, type MagentoProduct } from '../api/magento'
import { addToCart } from '../stores/cart'

const route = useRoute()
const router = useRouter()

const categoryName = ref('')
const products = ref<MagentoProduct[]>([])
const loading = ref(true)

onMounted(async () => {
  const categoryId = Number(route.params.id)
  const [allCategories, categoryProducts] = await Promise.all([
    getCategories(),
    getProducts(categoryId),
  ])
  const found = allCategories.find((c) => c.id === categoryId)
  categoryName.value = found ? `${found.parentName} – ${found.name}` : String(categoryId)
  products.value = categoryProducts
  loading.value = false
})

function goToProduct(sku: string) {
  router.push({ name: 'product-detail', params: { id: sku } })
}

function handleAddToCart(product: MagentoProduct) {
  addToCart(product.sku, product.price, product.name)
}
</script>

<template>
  <div class="category-page">
    <div class="back-button-container">
      <router-link to="/" class="back-button">← Back to Home</router-link>
    </div>

    <main class="content">
      <h1 class="category-title">{{ categoryName }}</h1>

      <div v-if="loading" class="loading">Loading products...</div>

      <div v-else-if="products.length > 0" class="products-grid">
        <div
          v-for="product in products"
          :key="product.sku"
          class="product-card"
        >
          <div class="product-image" @click="goToProduct(product.sku)">
            <img :src="product.image" :alt="product.name" />
          </div>
          <div class="product-info">
            <h3 class="product-name" @click="goToProduct(product.sku)">
              {{ product.name }}
            </h3>
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div class="product-description" v-html="product.description"></div>
            <div class="product-footer">
              <span class="product-price">{{ product.price.toFixed(2) }} {{ product.currency }}</span>
              <button class="add-to-cart-btn" @click="handleAddToCart(product)">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="no-products">No products in this category</div>
    </main>
  </div>
</template>

<style scoped>
.category-page {
  min-height: 100vh;
  background-color: #0a0e27;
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
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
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
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .category-title {
    font-size: 24px;
  }
}
</style>
