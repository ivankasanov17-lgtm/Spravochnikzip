<template>
  <div class="term-detail">
    <div class="back-button">
      <router-link :to="`/${categoryName}`" class="back-link"
        >&larr; Назад к {{ title }}</router-link
      >
    </div>

    <div class="term-card">
      <div class="term-header">
        <h1>{{ term.name }}</h1>
      </div>

      <div class="term-content">
        <p class="description">{{ term.description }}</p>

        <div v-if="term.attributes && term.attributes.length" class="attributes">
          <h4>Атрибуты:</h4>
          <ul>
            <li v-for="attr in term.attributes" :key="attr.name">
              <code>{{ attr.name }}</code>
              <span class="attr-desc">— {{ attr.description }}</span>
            </li>
          </ul>
        </div>

        <div v-if="term.example" class="example">
          <h4>Пример:</h4>
          <pre><code>{{ term.example }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Получаем название категории из маршрута
const route = useRoute()

// Определяем категорию более надежным способом
const categoryName = ref('')
if (route.path.startsWith('/html')) {
  categoryName.value = 'html'
} else if (route.path.startsWith('/css')) {
  categoryName.value = 'css'
} else if (route.path.startsWith('/javascript')) {
  categoryName.value = 'javascript'
} else if (route.path.startsWith('/vue')) {
  categoryName.value = 'vue'
} else if (route.path.startsWith('/nuxt')) {
  categoryName.value = 'nuxt'
}

// Определяем нужные данные термина в зависимости от категории
const term = ref({})
const title = ref('')
const router = useRouter()

// Загружаем соответствующий файл данных в зависимости от категории
const loadTermData = async () => {
  let terms = []

  switch (categoryName.value) {
    case 'html':
      const htmlModule = await import('@/data/html-terms.js')
      terms = htmlModule.htmlTerms
      title.value = 'HTML'
      break
    case 'css':
      const cssModule = await import('@/data/css-terms.js')
      terms = cssModule.cssTerms
      title.value = 'CSS'
      break
    case 'javascript':
      const jsModule = await import('@/data/javascript-terms.js')
      terms = jsModule.javascriptTerms
      title.value = 'JavaScript'
      break
    case 'vue':
      const vueModule = await import('@/data/vue-terms.js')
      terms = vueModule.vueTerms
      title.value = 'Vue'
      break
    case 'nuxt':
      const nuxtModule = await import('@/data/nuxt-terms.js')
      terms = nuxtModule.nuxtTerms
      title.value = 'Nuxt'
      break
    default:
      // Если категория не распознана, возвращаемся на главную
      router.push('/')
  }

  // Находим термин по названию из параметров маршрута
  const termName = decodeURIComponent(route.params.termName)

  // Функция для поиска термина во вложенной структуре
  const findTermInNestedStructure = (termsArray, name) => {
    for (const group of termsArray) {
      if (group.list && Array.isArray(group.list)) {
        const found = group.list.find((term) => term.name === name)
        if (found) return found
      } else if (group.name === name) {
        return group
      }
    }

    // Если не найдено во вложенной структуре, попробуем найти в плоском массиве
    return termsArray.find((term) => term.name === name) || null
  }

  const foundTerm = findTermInNestedStructure(terms, termName)

  if (foundTerm) {
    term.value = foundTerm
  } else {
    // Если термин не найден, возвращаемся к списку
    router.push(`/${categoryName.value}`)
  }
}

onMounted(() => {
  loadTermData()
})
</script>

<style scoped>
.term-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.back-button {
  margin-bottom: 1rem;
}

.back-link {
  color: #42b883;
  text-decoration: none;
  font-size: 1rem;
}

.back-link:hover {
  text-decoration: underline;
}

.term-card {
  background: #1a1a2e;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #2d2d44;
}

.term-header {
  padding: 1rem;
  border-bottom: 1px solid #2d2d44;
}

.term-header h1 {
  color: #42b883;
  font-size: 1.5rem;
}

.term-content {
  padding: 1rem;
}

.description {
  color: #ccc;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.attributes {
  margin-bottom: 1rem;
}

.attributes h4 {
  color: #888;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.attributes ul {
  list-style: none;
  padding: 0;
}

.attributes li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #2d2d44;
}

.attributes li:last-child {
  border-bottom: none;
}

.attributes code {
  color: #f7df1e;
  background: #0d1117;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-family: 'Fira Code', monospace;
  font-size: 0.9rem;
}

.attr-desc {
  color: #aaa;
  margin-left: 0.5rem;
}

.example h4 {
  color: #888;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.example pre {
  background: #0d1117;
  padding: 1rem;
  border-radius: 6px;
  overflow-x: auto;
}

.example code {
  color: #79c0ff;
  font-family: 'Fira Code', monospace;
  font-size: 0.9rem;
}
</style>
