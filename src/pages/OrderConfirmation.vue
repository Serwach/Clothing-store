<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { locale, t } = useI18n({ useScope: 'global' })

onMounted(() => {
  alert(t('thankYouMessage'))

  setTimeout(() => {
    router.push('/')
  }, 3000)
})
</script>

<template>
  <div class="confirmation">
    <div class="confirmation-content">
      <div class="success-icon">✓</div>
      <h1>{{ t('thankYouMessage') }}</h1>
      <p>{{ locale === 'pl' ? 'Twoje zamówienie zostało złożone pomyślnie. Wkrótce zostaniesz przekierowany na stronę główną.' : 'Your order has been placed successfully. You will be redirected to the home page shortly.' }}</p>
      <router-link to="/" class="home-link">{{ t('home') }}</router-link>
    </div>
  </div>
</template>

<style scoped>
.confirmation {
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  margin-top: -64px;
  padding-top: 84px;
}

.confirmation-content {
  text-align: center;
  background: linear-gradient(135deg, #2a2f4a 0%, #1a1f3a 100%);
  padding: 60px 40px;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
  max-width: 500px;
  border: 1px solid #2a2f4a;
}

.success-icon {
  font-size: 80px;
  color: #28a745;
  margin-bottom: 20px;
  font-weight: bold;
}

.confirmation-content h1 {
  color: #ff6b6b;
  margin: 20px 0;
  font-size: 28px;
}

.confirmation-content p {
  color: #b0b0b0;
  font-size: 16px;
  line-height: 1.6;
  margin: 20px 0;
}

.home-link {
  display: inline-block;
  margin-top: 30px;
  padding: 12px 40px;
  background-color: #ff6b6b;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.home-link:hover {
  background-color: #ff8585;
  transform: translateY(-2px);
}
</style>
