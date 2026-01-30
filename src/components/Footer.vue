<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n({ useScope: 'global' })
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h4>{{ locale === 'pl' ? 'O sklepie' : 'About Shop' }}</h4>
        <p>{{ locale === 'pl' ? 'Najlepszy sklep odzieżowy online' : 'Best online clothing store' }}</p>
      </div>

      <div class="footer-section">
        <h4>{{ locale === 'pl' ? 'Informacje' : 'Information' }}</h4>
        <ul>
          <li><a href="#contact">{{ locale === 'pl' ? 'Kontakt' : 'Contact' }}</a></li>
          <li><a href="#faq">{{ locale === 'pl' ? 'FAQ' : 'FAQ' }}</a></li>
          <li><a href="#delivery">{{ locale === 'pl' ? 'Dostawca' : 'Delivery' }}</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>{{ locale === 'pl' ? 'Prawne' : 'Legal' }}</h4>
        <ul>
          <li><a href="#terms">{{ locale === 'pl' ? 'Regulamin' : 'Terms & Conditions' }}</a></li>
          <li><a href="#privacy">{{ locale === 'pl' ? 'Polityka prywatności' : 'Privacy Policy' }}</a></li>
          <li><a href="#returns">{{ locale === 'pl' ? 'Zwroty' : 'Returns' }}</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4>{{ locale === 'pl' ? 'Śledź nas' : 'Follow Us' }}</h4>
        <div class="social-links">
          <a href="#facebook">Facebook</a>
          <a href="#instagram">Instagram</a>
          <a href="#twitter">Twitter</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>
        &copy; {{ currentYear }} ClothingStore.
        {{ locale === 'pl' ? 'Wszelkie prawa zastrzeżone.' : 'All rights reserved.' }}
      </p>
      <p class="terms-link">
        <a href="#terms">{{ locale === 'pl' ? 'Regulamin' : 'Terms & Conditions' }}</a>
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #1a1f3a 0%, #16213e 100%);
  color: #e0e0e0;
  border-top: 1px solid #2a2f4a;
  margin-top: 60px;
  padding: 40px 30px 20px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto 30px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.footer-section h4 {
  color: #ff6b6b;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 16px;
  font-weight: 600;
}

.footer-section p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: #b0b0b0;
}

.footer-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-section ul li {
  margin-bottom: 10px;
}

.footer-section a {
  color: #b0b0b0;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 14px;
}

.footer-section a:hover {
  color: #ff6b6b;
  text-decoration: underline;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-links a {
  display: inline-block;
  padding: 8px 12px;
  border: 1px solid #2a2f4a;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.social-links a:hover {
  border-color: #ff6b6b;
  color: #ff6b6b;
}

.footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 20px;
  border-top: 1px solid #2a2f4a;
  text-align: center;
  font-size: 12px;
  color: #808080;
}

.footer-bottom p {
  margin: 10px 0;
}

.terms-link a {
  color: #ff6b6b;
  text-decoration: none;
  transition: all 0.3s ease;
}

.terms-link a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .footer {
    padding: 30px 20px 15px;
  }
}
</style>
