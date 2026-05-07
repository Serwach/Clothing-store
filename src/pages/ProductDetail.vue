<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductBySku, type MagentoProduct } from '../api/magento'
import { addToCart } from '../stores/cart'

const route = useRoute()
const router = useRouter()
const product = ref<MagentoProduct | null>(null)
const loading = ref(true)

onMounted(async () => {
  const sku = route.params.id as string
  product.value = await getProductBySku(sku)
  loading.value = false
})

function handleAddToCart() {
  if (product.value) {
    addToCart(product.value.sku, product.value.price, product.value.name)
    alert('Added to cart!')
    router.push('/checkout')
  }
}
</script>

<template>
  <div class="product-detail">
    <div class="back-button-container">
      <button class="back-button" @click="$router.back()">← Back</button>
    </div>

    <div v-if="loading" class="loading">Loading...</div>

    <div v-else-if="product" class="product-content">
      <div class="product-image-container">
        <img :src="product.image" :alt="product.name" class="product-image" />
      </div>

      <div class="product-details">
        <h1>{{ product.name }}</h1>
        <p class="sku">SKU: {{ product.sku }}</p>
        <p class="price">{{ product.price }} {{ product.currency }}</p>

        <div class="description">
          <h3>Description</h3>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-html="product.description"></div>
        </div>

        <button class="add-to-cart-btn" @click="handleAddToCart">
          Add to Cart
        </button>
      </div>
    </div>

    <div v-else class="not-found">Product not found</div>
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

.sku {
  color: #888;
  font-size: 13px;
  margin: 0 0 16px 0;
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
