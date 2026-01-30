// Uproszczona baza danych IndexedDB dla sklepu odzieżowego
interface DBCollections {
  products: any[]
  categories: any[]
  orders: any[]
}

let db: IDBDatabase | null = null
let collections: DBCollections = {
  products: [],
  categories: [],
  orders: [],
}

export async function initDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('clothingstore', 1)

    request.onerror = () => reject(request.error)

    request.onsuccess = () => {
      db = request.result
      resolve(db)
    }

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result

      // Stwórz obiekty sklepów (collections)
      if (!database.objectStoreNames.contains('products')) {
        const productStore = database.createObjectStore('products', { keyPath: 'id' })
        productStore.createIndex('category', 'category', { unique: false })
      }

      if (!database.objectStoreNames.contains('categories')) {
        database.createObjectStore('categories', { keyPath: 'id' })
      }

      if (!database.objectStoreNames.contains('orders')) {
        database.createObjectStore('orders', { keyPath: 'id' })
      }
    }
  })
}

export function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized')
  }

  return {
    collections: {
      products: {
        find: (selector?: any) => ({
          exec: async () => {
            return new Promise((resolve, reject) => {
              const transaction = db!.transaction('products', 'readonly')
              const store = transaction.objectStore('products')
              const request = store.getAll()

              request.onsuccess = () => {
                let results = request.result
                if (selector && selector.category) {
                  results = results.filter((p: any) => p.category === selector.category)
                }
                resolve(results)
              }

              request.onerror = () => reject(request.error)
            })
          },
        }),
        findByIds: (ids: string[]) => ({
          exec: async () => {
            return new Promise((resolve, reject) => {
              const transaction = db!.transaction('products', 'readonly')
              const store = transaction.objectStore('products')
              const results = new Map()

              let completed = 0
              ids.forEach((id) => {
                const request = store.get(id)
                request.onsuccess = () => {
                  if (request.result) {
                    results.set(id, request.result)
                  }
                  completed++
                  if (completed === ids.length) {
                    resolve(results)
                  }
                }
                request.onerror = () => reject(request.error)
              })

              if (ids.length === 0) {
                resolve(results)
              }
            })
          },
        }),
        count: () => ({
          exec: async () => {
            return new Promise((resolve, reject) => {
              const transaction = db!.transaction('products', 'readonly')
              const store = transaction.objectStore('products')
              const request = store.count()

              request.onsuccess = () => resolve(request.result)
              request.onerror = () => reject(request.error)
            })
          },
        }),
        bulkInsert: async (items: any[]) => {
          return new Promise((resolve, reject) => {
            const transaction = db!.transaction('products', 'readwrite')
            const store = transaction.objectStore('products')

            items.forEach((item) => {
              store.put(item)
            })

            transaction.oncomplete = () => resolve(undefined)
            transaction.onerror = () => reject(transaction.error)
          })
        },
      },
      categories: {
        find: () => ({
          exec: async () => {
            return new Promise((resolve, reject) => {
              const transaction = db!.transaction('categories', 'readonly')
              const store = transaction.objectStore('categories')
              const request = store.getAll()

              request.onsuccess = () => resolve(request.result)
              request.onerror = () => reject(request.error)
            })
          },
        }),
        count: () => ({
          exec: async () => {
            return new Promise((resolve, reject) => {
              const transaction = db!.transaction('categories', 'readonly')
              const store = transaction.objectStore('categories')
              const request = store.count()

              request.onsuccess = () => resolve(request.result)
              request.onerror = () => reject(request.error)
            })
          },
        }),
        bulkInsert: async (items: any[]) => {
          return new Promise((resolve, reject) => {
            const transaction = db!.transaction('categories', 'readwrite')
            const store = transaction.objectStore('categories')

            items.forEach((item) => {
              store.put(item)
            })

            transaction.oncomplete = () => resolve(undefined)
            transaction.onerror = () => reject(transaction.error)
          })
        },
      },
      orders: {
        insert: async (order: any) => {
          return new Promise((resolve, reject) => {
            const transaction = db!.transaction('orders', 'readwrite')
            const store = transaction.objectStore('orders')
            const request = store.put(order)

            request.onsuccess = () => resolve(undefined)
            request.onerror = () => reject(request.error)
          })
        },
      },
    },
  }
}
