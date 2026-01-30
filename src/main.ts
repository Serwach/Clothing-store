import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { initDatabase, getDatabase } from './db/database'
import { seedDatabase } from './db/seedData'
import { loadCart } from './stores/cart'

async function bootstrap() {
  // Inicjalizuj bazę danych
  await initDatabase()
  // Załaduj dane
  await seedDatabase()
  // Załaduj koszyk
  loadCart()

  const app = createApp(App)
  app.use(router)
  app.use(i18n)
  app.mount('#app')
}

bootstrap()
