<script setup>
import { RouterLink } from 'vue-router'

const categories = [
  { name: 'HTML', path: '/html', description: 'Язык разметки гипертекста', color: '#e34c26' },
  { name: 'CSS', path: '/css', description: 'Каскадные таблицы стилей', color: '#264de4' },
  { name: 'JavaScript', path: '/javascript', description: 'Язык программирования для веб', color: '#f7df1e' },
  { name: 'Vue 2/3', path: '/vue', description: 'Прогрессивный JavaScript фреймворк', color: '#42b883' },
  { name: 'Nuxt 2/3/4', path: '/nuxt', description: 'Фреймворк на основе Vue', color: '#00dc82' }
]
</script>

<template>
  <div class="home">
    <h2>Добро пожаловать в справочник!</h2>
    <p class="intro">Выберите категорию для просмотра терминов:</p>
    
    <div class="categories">
      <RouterLink 
        v-for="cat in categories" 
        :key="cat.path" 
        :to="cat.path"
        class="category-card"
        :style="{ '--accent': cat.color }"
      >
        <h3>{{ cat.name }}</h3>
        <p>{{ cat.description }}</p>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.home h2 {
  margin-bottom: 1rem;
  color: #42b883;
}

.intro {
  color: #888;
  margin-bottom: 2rem;
}

.categories {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.category-card {
  background: #1a1a2e;
  padding: 1.5rem;
  border-radius: 12px;
  text-decoration: none;
  color: #fff;
  border: 2px solid transparent;
  transition: all 0.3s;
}

.category-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.category-card h3 {
  color: var(--accent);
  margin-bottom: 0.5rem;
}

.category-card p {
  color: #888;
  font-size: 0.9rem;
}
</style>
