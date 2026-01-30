<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n({ useScope: 'global' })

function switchLanguage(lang: string) {
  locale.value = lang
  localStorage.setItem('locale', lang)
}
</script>

<template>
  <div class="language-switcher">
    <button
      :class="{ active: locale === 'pl' }"
      @click="switchLanguage('pl')"
    >
      {{ t('pl') }}
    </button>
    <span class="separator">|</span>
    <button
      :class="{ active: locale === 'en' }"
      @click="switchLanguage('en')"
    >
      {{ t('en') }}
    </button>
  </div>
</template>

<style scoped>
.language-switcher {
  display: flex;
  gap: 4px;
  align-items: center;
}

.language-switcher button {
  padding: 6px 12px;
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  color: #e0e0e0;
  font-size: 14px;
}

.language-switcher button:hover {
  color: #ff6b6b;
  text-decoration: underline;
}

.language-switcher button.active {
  color: #ff6b6b;
  text-decoration: underline;
  font-weight: bold;
}

.separator {
  color: #555;
  opacity: 0.7;
}
</style>
