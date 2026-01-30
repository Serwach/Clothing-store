import { createI18n } from 'vue-i18n'

const messages = {
  pl: {
    home: 'Strona Główna',
    checkout: 'Koszyk',
    language: 'Język',
    pl: 'Polski',
    en: 'English',
    addToCart: 'Dodaj do koszyka',
    cart: 'Koszyk',
    checkout_btn: 'Przejdź do kasy',
    email: 'Email',
    address: 'Adres',
    placeOrder: 'Złóż zamówienie',
    orderTotal: 'Razem',
    emptyCart: 'Twój koszyk jest pusty',
    categories: 'Kategorie',
    featuredProducts: 'Produkty',
    price: 'Cena',
    description: 'Opis',
    backToHome: 'Wróć do strony głównej',
    thankYouMessage: 'Dziękujemy za złożenie zamówienia!',
  },
  en: {
    home: 'Home',
    checkout: 'Checkout',
    language: 'Language',
    pl: 'Polish',
    en: 'English',
    addToCart: 'Add to Cart',
    cart: 'Cart',
    checkout_btn: 'Go to Checkout',
    email: 'Email',
    address: 'Address',
    placeOrder: 'Place Order',
    orderTotal: 'Total',
    emptyCart: 'Your cart is empty',
    categories: 'Categories',
    featuredProducts: 'Products',
    price: 'Price',
    description: 'Description',
    backToHome: 'Back to Home',
    thankYouMessage: 'Thank you for placing an order!',
  },
}

const i18n = createI18n({
  locale: localStorage.getItem('locale') || 'pl',
  messages,
})

export default i18n
