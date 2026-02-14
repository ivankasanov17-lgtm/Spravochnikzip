<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-container">
    <header>
      <h1 class="title">Frontend Glossary</h1>
      <p class="subtitle">Справочник терминов веб-разработки</p>

      <nav>
        <RouterLink to="/">Главная</RouterLink>
        <RouterLink to="/html">HTML</RouterLink>
        <RouterLink to="/css">CSS</RouterLink>
        <RouterLink to="/javascript">JavaScript</RouterLink>
        <RouterLink to="/vue2">Vue 2</RouterLink>
        <RouterLink to="/vue3">Vue 3</RouterLink>
        <RouterLink to="/nuxt2">Nuxt 2</RouterLink>
        <RouterLink to="/nuxt3">Nuxt 3</RouterLink>
        <RouterLink to="/nuxt4">Nuxt 4</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #1a1a2e;
  color: #eee;
  min-height: 100vh;
}

.app-container {
  max-width: 1200px;
  width: 70vw;
  margin: 0 auto;
  padding: 2rem;
}

header {
  text-align: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2.5rem;
  color: #42b883;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #888;
  margin-bottom: 1.5rem;
}

nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

nav a {
  padding: 0.5rem 1rem;
  background: #2d2d44;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.3s;
}

nav a:hover {
  background: #42b883;
}

nav a.router-link-active {
  background: #42b883;
  color: #1a1a2e;
}

main {
  background: #16213e;
  border-radius: 12px;
  padding: 2rem;
  min-height: 60vh;
}
</style>
