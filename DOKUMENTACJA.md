# Dokumentacja Techniczna - ClothingStore

## Spis treści
1. [Przegląd architektury](#przegląd-architektury)
2. [Struktura aplikacji](#struktura-aplikacji)
3. [Baza danych](#baza-danych)
4. [Komponenty](#komponenty)
5. [Strony](#strony)
6. [Routing](#routing)
7. [Stan globalny](#stan-globalny)
8. [Internacjonalizacja](#internacjonalizacja)
9. [Style i motywy](#style-i-motywy)

---

## Przegląd architektury

ClothingStore to aplikacja e-commerce zbudowana na Vue 3 + TypeScript z bundlerem Vite. Architektura opiera się na następujących elementach:

```
┌─────────────────────────────────────────────────────────────┐
│                      Vue 3 Application                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │               Router (vue-router)                        ││
│  │  - Home (/)                                              ││
│  │  - Category (/category/:id)                              ││
│  │  - Product Detail (/product/:id)                         ││
│  │  - Checkout (/checkout)                                  ││
│  │  - Order Confirmation (/order-confirmation)              ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │            IndexedDB Database (Storage)                  ││
│  │  - Collections: products, categories, orders             ││
│  └─────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐│
│  │         State Management (Reactive Store)                ││
│  │  - Cart store (dodawanie/usuwanie produktów)            ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

---

## Struktura aplikacji

```
src/
├── components/          # Komponenty wielokrotnego użytku
│   ├── CategoryTree.vue      # Menu kategorii (header)
│   ├── ProductSlider.vue     # Slider produktów (Home)
│   ├── LanguageSwitcher.vue  # Przełącznik PL/EN
│   └── Footer.vue            # Stopka strony
├── pages/               # Strony (components kierowane przez router)
│   ├── Home.vue             # Strona główna (slider wszystkich produktów)
│   ├── CategoryPage.vue      # Listing produktów kategorii (3 kolumny)
│   ├── ProductDetail.vue     # Szczegóły produktu
│   ├── Checkout.vue          # Koszyk i formularz zamówienia
│   └── OrderConfirmation.vue # Potwierdzenie zamówienia
├── db/                  # Warstwa bazy danych
│   ├── database.ts      # Wrapper IndexedDB
│   └── seedData.ts      # Dane inicjalizacyjne
├── stores/              # Stan globalny aplikacji
│   └── cart.ts          # Store koszyka
├── i18n.ts             # Konfiguracja międzynarodowości
├── router.ts           # Konfiguracja routingu
├── main.ts             # Punkt wejścia aplikacji
├── App.vue             # Komponent root (navbar + footer)
└── env.d.ts            # Type definitions dla Vue
```

---

## Baza danych

### IndexedDB Wrapper (`src/db/database.ts`)

Aplikacja używa **IndexedDB** zamiast RxDB dla uproszczenia i uniknięcia problemów z bundlerem.

#### Struktura bazy danych:

```typescript
// Collections (obiekty przechowywane)
{
  products: [
    {
      id: string              // np. "prod-1"
      namepl: string          // polska nazwa
      nameen: string          // angielska nazwa
      descriptionpl: string   // polski opis
      descriptionen: string   // angielski opis
      price: number           // cena w PLN
      image: string           // URL obrazu
      category: string        // id kategorii (cat-1, cat-2, cat-3)
    }
  ],
  categories: [
    {
      id: string              // np. "cat-1"
      namepl: string          // "Koszulki"
      nameen: string          // "T-Shirts"
    }
  ],
  orders: [
    {
      id: string              // UUID
      items: Array            // tablica produktów w zamówieniu
      email: string
      address: string
      phone: string
      createdAt: number       // timestamp
      total: number           // suma zamówienia
    }
  ]
}
```

### Seed Data (`src/db/seedData.ts`)

Podczas inicjalizacji aplikacji (w `main.ts`) wykonywana jest funkcja `seedDatabase()`, która:

1. Sprawdza czy baza jest pusta
2. Jeśli tak → wstawia 3 kategorie i 30 produktów (10 na kategorię)
3. Jeśli nie → nic nie robi (idempotentne)

**Kategorie:**
- `cat-1`: Koszulki (T-Shirts) - 10 produktów
- `cat-2`: Spodnie (Pants) - 10 produktów
- `cat-3`: Kurtki (Jackets) - 10 produktów

---

## Komponenty

### CategoryTree (`src/components/CategoryTree.vue`)

Wyświetla menu kategorii w headerze aplikacji (navbar-center).

**Funkcjonalność:**
- Pobiera kategorie z bazy danych
- Wyświetla 4 przyciski: "Wszystkie" + 3 kategorie
- Kliknięcie naviguje do strony kategorii za pośrednictwem routera

```typescript
function selectCategory(categoryId: string | null) {
  if (categoryId) {
    router.push({ name: 'category', params: { id: categoryId } })
  } else {
    router.push({ name: 'home' })
  }
}
```

### ProductSlider (`src/components/ProductSlider.vue`)

Carousel'a z produktami - pokazuje 3 produkty jednocześnie.

**Props:**
```typescript
categoryId: string | null  // null = wszystkie produkty
```

**Funkcjonalność:**
- Obserwuje zmiany `categoryId` za pomocą `watch()`
- Pobiera produkty z bazy dla danej kategorii
- Wyświetla slider z przyciskami prev/next
- Kliknięcie na produkt naviguje do `/product/:id`

### LanguageSwitcher (`src/components/LanguageSwitcher.vue`)

Przełącznik języka w headerze.

**Funkcjonalność:**
- Przełącza między PL i EN
- Aktualizuje wartość `locale` w i18n globalnie
- Zmienia zawartość wszystkich stron automatycznie

### Footer (`src/components/Footer.vue`)

Stopka ze stałymi informacjami.

**Zawiera:**
- Bieżący rok
- Linki: O nas, Informacje, Regulamin, Kontakt
- Sekcja "Śledź nas" (placeholder)

---

## Strony

### Home (`src/pages/Home.vue`)

Strona główna aplikacji.

**Elementy:**
1. **Banner** - zdjęcie „Discover Latest Collections"
2. **ProductSlider** - wyświetla wszystkie produkty (30) w carouelu
   - `<ProductSlider :categoryId="null" />`

**User Flow:**
- Użytkownik widzi wszystkie produkty
- Może przeglądać slider
- Może kliknąć kategorię w headerze → przejście do CategoryPage

### CategoryPage (`src/pages/CategoryPage.vue`)

Strona z listingiem produktów konkretnej kategorii.

**Zmienne:**
- `categoryId` - pobierana z `route.params.id`
- `category` - obiekt kategorii z bazy
- `products` - tablica produktów danej kategorii

**Elementy:**
1. **Banner** - unikalny obraz dla każdej kategorii
2. **Back button** - sticky button do powrotu na home
3. **Grid produktów** - 3 kolumny (responsive)
   - Na medium: 2 kolumny
   - Na mobile: 1 kolumna

**Struktura karty produktu:**
```
┌─────────────────────────┐
│  Obrazek produktu       │ <- clickable -> ProductDetail
├─────────────────────────┤
│  Nazwa (clickable)      │
│  Krótki opis            │
├─────────────────────────┤
│  Cena | [Dodaj do koszyka] │
└─────────────────────────┘
```

### ProductDetail (`src/pages/ProductDetail.vue`)

Szczegóły produktu.

**Elementy:**
- Duży obrazek
- Nazwa i opis pełny
- Cena
- Button "Dodaj do koszyka"
- Sticky "Back to Home" button

**Funkcjonalność:**
- Po kliknięciu "Dodaj do koszyka" → dodanie do cart store
- Automatyczne przejście do `/checkout`

### Checkout (`src/pages/Checkout.vue`)

Koszyk i formularz zamówienia.

**Elementy:**
1. Lista produktów w koszyku
2. Obliczona suma
3. Formularz z polami:
   - Email
   - Adres
   - Numer telefonu
4. Button "Złóż zamówienie"

**Funkcjonalność:**
- Walidacja pól
- Zapisanie zamówienia do IndexedDB (collection: orders)
- Czyszczenie koszyka
- Navigacja do `/order-confirmation`

### OrderConfirmation (`src/pages/OrderConfirmation.vue`)

Potwierdzenie zamówienia.

**Elementy:**
- Komunikat success z ikoną checkmark
- Numer zamówienia (UUID)
- Przycisk "Wróć do domu"

**Funkcjonalność:**
- Auto-redirect na home po 3 sekundach
- Jeśli koszyk jest pusty → redirect natychmiast

---

## Routing

Konfiguracja routera (`src/router.ts`):

```typescript
const routes = [
  { path: '/',                  name: 'home',              component: Home },
  { path: '/category/:id',      name: 'category',          component: CategoryPage },
  { path: '/product/:id',       name: 'product-detail',    component: ProductDetail },
  { path: '/checkout',          name: 'checkout',          component: Checkout },
  { path: '/order-confirmation',name: 'order-confirmation',component: OrderConfirmation },
]
```

### Nawigacja między stronami:

```
Home
  ↓ (klik kategoria w headerze)
  CategoryPage (/category/:id)
    ↓ (klik produkt)
    ProductDetail (/product/:id)
      ↓ (klik "Dodaj do koszyka")
      Checkout (/checkout)
        ↓ (klik "Złóż zamówienie")
        OrderConfirmation (/order-confirmation)
          ↓ (auto po 3s lub klik button)
          Home
```

---

## Stan globalny

### Cart Store (`src/stores/cart.ts`)

Zarządzanie koszyka globalnie za pomocą Vue's `reactive()`.

```typescript
interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

interface CartStore {
  items: CartItem[]
  addToCart(item: CartItem): void
  removeFromCart(itemId: string): void
  clearCart(): void
  getCartTotal(): number
  loadCart(): void
}
```

**Persistence:**
- Koszyk jest zapisywany w `localStorage` przy każdej zmianie
- Przy załadowaniu aplikacji `loadCart()` przywraca koszyk

**Używanie w komponencie:**
```typescript
import { addToCart, cartStore } from '@/stores/cart'

// Dodanie produktu
addToCart({
  id: 'prod-1',
  name: 'Koszulka',
  price: 29.99,
  quantity: 1,
  image: 'url...'
})

// Dostęp do koszyka
console.log(cartStore.items)
```

---

## Internacjonalizacja

### i18n Konfiguracja (`src/i18n.ts`)

Używamy `vue-i18n` z globalnym scope'm.

```typescript
const i18n = createI18n({
  legacy: false,
  locale: 'pl',
  fallbackLocale: 'en',
  globalInjection: true,
  useScope: 'global',  // ← Ważne! Umożliwia zmianę lokalnie
  messages: { ... }
})
```

### Wiadomości:

```javascript
{
  pl: {
    'home': 'Strona główna',
    'category': 'Kategoria',
    // ... ~20 wiadomości
  },
  en: {
    'home': 'Home',
    'category': 'Category',
    // ...
  }
}
```

### Używanie w komponentach:

```typescript
const { locale } = useI18n({ useScope: 'global' })

// Template:
// {{ locale === 'pl' ? 'Polski tekst' : 'English text' }}
```

---

## Style i motywy

### Dark Theme

Aplikacja używa spójnego dark theme'u:

| Element | Kolor |
|---------|-------|
| Główne tło | `#0a0e27` |
| Kontenery | `#1a1f3a` |
| Gradienty | `#1a1f3a → #16213e` |
| Tekst główny | `#e0e0e0` |
| Tekst wtórny | `#b0b0b0` |
| Akcent/CTA | `#ff6b6b` |
| Granice | `#2a2f4a` |

### Responsive Design

Breakpoints:
- **Desktop** (1024px+): Pełny layout
- **Tablet** (768px-1023px): Dostosowana grid (2 kolumny)
- **Mobile** (<768px): Single column, zmniejszone fonty

### Struktura CSS

Każdy komponent ma `<style scoped>` - style są izolowane na ten komponent.

**Klasy konwencji:**
- `.container` - element główny
- `.header / .footer` - sekcje
- `.btn / .button` - przyciski
- `.-active / .is-active` - stany
- `.product-card` - karty produktów

---

## Przepływ danych

### Dodawanie produktu do koszyka:

```
User clicks "Dodaj do koszyka"
  ↓
addToCart() in component
  ↓
cartStore.addToCart() called
  ↓
Item added to reactive array
  ↓
localStorage updated
  ↓
Cart badge in header updates (computed)
```

### Zmiana kategorii:

```
User clicks category button
  ↓
CategoryTree.selectCategory() called
  ↓
router.push('/category/cat-1')
  ↓
CategoryPage mounts
  ↓
route.params.id extracted
  ↓
DB query: products where category = cat-1
  ↓
Grid renders with 10 products
```

---

## Inicjalizacja aplikacji

Sekwencja startowa (`src/main.ts`):

1. **Inicjalizacja IndexedDB** - `getDatabase()` tworzy/otwiera bazę
2. **Seed danych** - `seedDatabase()` wstawia kategorie i produkty
3. **Setup i18n** - konfiguracja internacjonalizacji
4. **Setup router** - konfiguracja nawigacji
5. **Mount aplikacji** - `app.mount('#app')`

```typescript
import { seedDatabase } from './db/seedData'

async function main() {
  await seedDatabase()  // ← Ważne: czeka aż baza będzie gotowa
  app.use(i18n)
  app.use(router)
  app.mount('#app')
}

main()
```

---

## Hiperlinki i nawigacja

### `<router-link>` vs `router.push()`

**`<router-link>`** - dla statycznych linków:
```vue
<router-link to="/checkout" class="cart-link">Koszyk</router-link>
<router-link :to="{ name: 'product-detail', params: { id: 'prod-1' } }">Produkt</router-link>
```

**`router.push()`** - dla programowej nawigacji (w JS):
```typescript
router.push({ name: 'category', params: { id: categoryId } })
router.push('/checkout')
```

---

## Wdrażanie

### Build dla produkcji:
```bash
npm run build
```

Wynik w `dist/` - statyczne pliki do wdrożenia.

### Development:
```bash
npm run dev
```

Server na `http://localhost:5174` z hot reload.

---

## Troubleshooting

### Baza danych nie się załadowała
**Rozwiązanie:** Wyczyść IndexedDB w DevTools (Application → IndexedDB → Delete Database)

### Kategorie nie zmieniają produktów
**Sprawdzenie:** 
- Czy produkty mają przypisane `category` field?
- Czy `ProductSlider` obserwuje prop `categoryId`?

### Slider pokazuje duplikaty
**Przyczyna:** Może być niewystarczająco produktów w kategorii. Każda kategoria powinna mieć min. 3 produkty.

---

## Pozostałe notatki

- **Brak autentykacji** - aplikacja nie ma systemu loginowania (in-memory cart)
- **Brak płatności** - zamówienia są tylko symulowane (zapisane w DB)
- **CORS** - zdjęcia pochodzą z Unsplash (publiczny dostęp)
- **TypeScript** - cała aplikacja jest w TypeScript dla type-safety
