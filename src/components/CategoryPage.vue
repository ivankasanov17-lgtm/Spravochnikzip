<script setup>
import { computed, ref } from 'vue'
import TermCard from './TermCard.vue'

const props = defineProps({
  title: String,
  description: String,
  terms: Array,
  color: {
    type: String,
    default: '#42b883'
  },
  categoryName: {
    type: String,
    required: true
  },
  dataType: {
    type: String,
    default: 'html', // 'html' для структуры с label/list, 'css' для структуры с name/description/attributes
    validator: (value) => ['html', 'css'].includes(value)
  }
})

const searchQuery = ref('')

const filteredTerms = computed(() => {
  if (!searchQuery.value) return props.terms

  const query = searchQuery.value.toLowerCase()

  if (props.dataType === 'html') {
    // Структура с label и list
    return props.terms
      .map((item) => {
        const filteredList = item.list.filter(
          (term) =>
            term.name.toLowerCase().includes(query) ||
            term.description.toLowerCase().includes(query)
        )
        return {
          ...item,
          list: filteredList
        }
      })
      .filter((item) => item.list.length > 0)
  } else {
    // Структура с name/description/attributes (CSS-подобная)
    return props.terms.filter(
      (term) =>
        term.name.toLowerCase().includes(query) ||
        term.description.toLowerCase().includes(query) ||
        (term.attributes &&
          term.attributes.some(
            (attr) =>
              attr.name.toLowerCase().includes(query) ||
              attr.description.toLowerCase().includes(query)
          ))
    )
  }
})

// Функция для получения терминов в зависимости от типа данных
const getTermsForDisplay = computed(() => {
  if (props.dataType === 'html') {
    return props.terms.map((item) => ({
      label: item.label,
      list: item.list
    }))
  } else {
    // Для CSS-подобной структуры преобразуем каждый элемент в подходящий формат
    return [
      {
        label: '',
        list: props.terms.map((term) => ({
          name: term.name,
          description: term.description,
          example: term.example,
          attributes: term.attributes
        }))
      }
    ]
  }
})

const getFilteredTermsForDisplay = computed(() => {
  if (props.dataType === 'html') {
    return filteredTerms.value
  } else {
    return [
      {
        label: '',
        list: filteredTerms.value
      }
    ]
  }
})
</script>

<template>
  <div class="category-page">
    <div class="header" :style="{ '--accent': color }">
      <h2>{{ title }}</h2>
      <p>{{ description }}</p>
    </div>

    <div class="search-box">
      <input v-model="searchQuery" type="text" placeholder="Поиск терминов..." />
    </div>

    <div v-if="filteredTerms.length === 0" class="empty-state">
      <p v-if="searchQuery">Термины не найдены</p>
      <p v-else>Термины пока не добавлены. Скоро здесь появится информация!</p>
    </div>

    <div v-else class="terms-list">
      <template v-for="(items, index) in getFilteredTermsForDisplay" :key="index">
        <p v-if="items.label" class="label">{{ items.label }}</p>
        <TermCard
          v-for="term in items.list"
          :key="term.name"
          :term="term"
          :category-name="categoryName"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.header {
  margin-bottom: 2rem;
}

.header h2 {
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.header p {
  color: #888;
}

.search-box {
  margin-bottom: 1.5rem;
}

.search-box input {
  width: 100%;
  max-width: 400px;
  padding: 0.75rem 1rem;
  border: 1px solid #2d2d44;
  border-radius: 8px;
  background: #1a1a2e;
  color: #fff;
  font-size: 1rem;
}

.search-box input:focus {
  outline: none;
  border-color: #42b883;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.terms-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
@media screen and (max-width: 960px) {
  .terms-list {
    grid-template-columns: 1fr;
  }
}
</style>
