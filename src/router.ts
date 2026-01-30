import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import CategoryPage from './pages/CategoryPage.vue'
import ProductDetail from './pages/ProductDetail.vue'
import Checkout from './pages/Checkout.vue'
import OrderConfirmation from './pages/OrderConfirmation.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
  },
  {
    path: '/category/:id',
    name: 'category',
    component: CategoryPage,
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetail,
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: Checkout,
  },
  {
    path: '/order-confirmation',
    name: 'order-confirmation',
    component: OrderConfirmation,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
