<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ProductSlider from '../components/ProductSlider.vue'

const { locale } = useI18n({ useScope: 'global' })

const banner = {
  pl: 'Odkryj najnowsze kolekcje',
  en: 'Discover Latest Collections',
  image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&h=400&fit=crop',
}

</script>

<template>
  <div class="home">
    <div class="banner">
      <img 
        :src="banner.image"
        :alt="banner.pl"
        class="banner-image"
      />
      <div class="banner-overlay"></div>
      <div class="banner-text">
        <h2>{{ locale === 'pl' ? banner.pl : banner.en }}</h2>
        <p>{{ locale === 'pl' ? 'Trendy, stylowe, wygodne' : 'Trendy, Stylish, Comfortable' }}</p>
      </div>
    </div>

    <main class="content">
      <ProductSlider :categoryId="null" />
    </main>
  </div>
</template>

<style scoped>
.home {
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
  margin: 0 0 20px 0;
  text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.7);
  font-weight: bold;
}

.banner-text p {
  font-size: 24px;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 40px 20px;
}

@media (max-width: 768px) {
  .banner {
    height: 250px;
  }

  .banner-text h2 {
    font-size: 28px;
  }

  .banner-text p {
    font-size: 16px;
  }
}
</style>
