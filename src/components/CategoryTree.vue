<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getDatabase } from '../db/database'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const { locale } = useI18n({ useScope: 'global' })
const router = useRouter()
const categories = ref<any[]>([])
const selectedCategory = ref<string | null>(null)

onMounted(async () => {
  const db = getDatabase()
  const allCategories = await db.collections.categories.find().exec()
  categories.value = allCategories
})

function selectCategory(categoryId: string | null) {
  selectedCategory.value = categoryId
  if (categoryId) {
    router.push({ name: 'category', params: { id: categoryId } })
  } else {
    router.push({ name: 'home' })
  }
}

function getCategoryName(category: any) {
  return locale.value === 'pl' ? category.namepl : category.nameen
}
</script>

<template>
  <div class="category-tree">
    <button
      class="category-btn"
      :class="{ active: selectedCategory === null }"
      @click="selectCategory(null)"
    >
      {{ locale === 'pl' ? 'Wszystkie' : 'All' }}
    </button>
    <button
      v-for="category in categories"
      :key="category.id"
      class="category-btn"
      :class="{ active: selectedCategory === category.id }"
      @click="selectCategory(category.id)"
    >
      {{ getCategoryName(category) }}
    </button>
  </div>
</template>

<style scoped>
.category-tree {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}

.category-btn {
  padding: 8px 16px;
  border: 2px solid #ff6b6b;
  background-color: transparent;
  color: #e0e0e0;
  cursor: pointer;
  border-radius: 20px;
  font-weight: 500;
  transition: all 0.3s ease;
  white-space: nowrap;
  font-size: 14px;
}

.category-btn:hover {
  background-color: rgba(255, 107, 107, 0.1);
  border-color: #ff8585;
  color: #ffffff;
}

.category-btn.active {
  background-color: #ff6b6b;
  color: white;
  border-color: #ff6b6b;
  box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
}
</style>
