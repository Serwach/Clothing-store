import { reactive } from 'vue'

interface CartItem {
  productId: string
  quantity: number
  price: number
  namepl: string
  nameen: string
}

export const cartStore = reactive<{
  items: CartItem[]
}>({
  items: [],
})

export function addToCart(
  productId: string,
  price: number,
  namepl: string,
  nameen: string
) {
  const existingItem = cartStore.items.find((item) => item.productId === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cartStore.items.push({
      productId,
      quantity: 1,
      price,
      namepl,
      nameen,
    })
  }

  localStorage.setItem('cart', JSON.stringify(cartStore.items))
}

export function removeFromCart(productId: string) {
  const index = cartStore.items.findIndex((item) => item.productId === productId)
  if (index > -1) {
    cartStore.items.splice(index, 1)
  }
  localStorage.setItem('cart', JSON.stringify(cartStore.items))
}

export function clearCart() {
  cartStore.items = []
  localStorage.removeItem('cart')
}

export function loadCart() {
  const saved = localStorage.getItem('cart')
  if (saved) {
    cartStore.items = JSON.parse(saved)
  }
}

export function getCartTotal() {
  return cartStore.items.reduce((total, item) => total + item.price * item.quantity, 0)
}
