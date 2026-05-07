import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { loadCart } from './stores/cart'
import { loadAuth } from './stores/auth'

loadCart()
loadAuth()

const app = createApp(App)
app.use(router)
app.use(i18n)
app.mount('#app')
