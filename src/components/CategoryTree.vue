<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getCategories, type MagentoCategory } from '../api/magento'
import { useRouter } from 'vue-router'

const router = useRouter()
const categories = ref<MagentoCategory[]>([])
const selectedId = ref<number | null>(null)

onMounted(async () => {
  categories.value = await getCategories()
})

function selectCategory(id: number | null) {
  selectedId.value = id
  if (id) {
    router.push({ name: 'category', params: { id: String(id) } })
  } else {
    router.push({ name: 'home' })
  }
}
</script>

<template>
  <div class="category-tree">
    <button
      class="category-btn"
      :class="{ active: selectedId === null }"
      @click="selectCategory(null)"
    >
      All
    </button>
    <button
      v-for="cat in categories"
      :key="cat.id"
      class="category-btn"
      :class="{ active: selectedId === cat.id }"
      @click="selectCategory(cat.id)"
    >
      {{ cat.parentName }} – {{ cat.name }}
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
