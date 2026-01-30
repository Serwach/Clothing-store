<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { getDatabase } from '../db/database'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { addToCart } from '../stores/cart'

interface Product {
  id: string
  namepl: string
  nameen: string
  price: number
  image: string
  category: string
}

const props = defineProps<{
  categoryId: string | null
}>()

const { locale } = useI18n({ useScope: 'global' })
const router = useRouter()
const products = ref<Product[]>([])
const currentSlide = ref(0)

async function loadProducts() {
  const db = getDatabase()
  let query: any

  if (props.categoryId) {
    query = db.collections.products.find({ selector: { category: props.categoryId } })
  } else {
    query = db.collections.products.find()
  }

  const result = await query.exec()
  products.value = result
  currentSlide.value = 0
}

onMounted(() => {
  loadProducts()
})

// Obserwuj zmiany categoryId
watch(() => props.categoryId, () => {
  loadProducts()
})

const visibleProducts = computed(() => {
  return products.value.slice(currentSlide.value, currentSlide.value + 3)
})

function nextSlide() {
  if (currentSlide.value < products.value.length - 3) {
    currentSlide.value += 1
  }
}

function prevSlide() {
  if (currentSlide.value > 0) {
    currentSlide.value -= 1
  }
}

function getProductName(product: Product) {
  return locale.value === 'pl' ? product.namepl : product.nameen
}

function goToProduct(productId: string) {
  router.push(`/product/${productId}`)
}

function handleAddToCart(product: Product) {
  addToCart(product.id, product.price, product.namepl, product.nameen)
  alert(locale.value === 'pl' ? 'Dodano do koszyka!' : 'Added to cart!')
}
</script>

<template>
  <div class="product-slider">
    <div v-if="products.length === 0" class="empty-message">
      {{ locale === 'pl' ? 'Brak produktów w tej kategorii' : 'No products in this category' }}
    </div>

    <div v-else class="slider-container">
      <button
        class="slider-button prev"
        :disabled="currentSlide === 0"
        @click="prevSlide"
      >
        &#10094;
      </button>

      <div class="products-wrapper">
        <div
          v-for="product in visibleProducts"
          :key="product.id"
          class="product-card"
        >
          <img
            :src="product.image"
            :alt="getProductName(product)"
            class="product-image"
            @click="goToProduct(product.id)"
            style="cursor: pointer"
          />
          <div class="product-info">
            <h4 class="product-name">{{ getProductName(product) }}</h4>
            <p class="product-price">{{ product.price }} zł</p>
            <button
              class="add-to-cart-btn"
              @click="handleAddToCart(product)"
            >
              {{ locale === 'pl' ? 'Dodaj do koszyka' : 'Add to Cart' }}
            </button>
          </div>
        </div>
      </div>

      <button
        class="slider-button next"
        :disabled="currentSlide >= products.length - 3"
        @click="nextSlide"
      >
        &#10095;
      </button>
    </div>
  </div>
</template>

<style scoped>
.product-slider {
  width: 100%;
  margin-top: 30px;
}

.empty-message {
  text-align: center;
  padding: 40px;
  color: #888;
  font-size: 16px;
}

.slider-container {
  display: flex;
  align-items: center;
  gap: 20px;
}

.slider-button {
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 18px;
  transition: all 0.3s ease;
  flex-shrink: 0;
  font-weight: bold;
}

.slider-button:hover:not(:disabled) {
  background-color: #ff8585;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
  transform: scale(1.05);
}

.slider-button:disabled {
  background-color: #444;
  color: #666;
  cursor: not-allowed;
}

.products-wrapper {
  display: flex;
  gap: 20px;
  flex: 1;
  overflow: hidden;
}

.product-card {
  flex: 1;
  min-width: 250px;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #2a2f4a;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(255, 107, 107, 0.2);
}

.product-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-info {
  padding: 16px;
}

.product-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: #e0e0e0;
  font-weight: 500;
}

.product-price {
  margin: 0 0 12px 0;
  font-size: 18px;
  font-weight: bold;
  color: #ff6b6b;
}

.add-to-cart-btn {
  width: 100%;
  padding: 10px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
}

.add-to-cart-btn:hover {
  background-color: #ff8585;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}
</style>
