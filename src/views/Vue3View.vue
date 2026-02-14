<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { vue3Terms } from '@/data/vue3-terms.js'
</script>

<template>
  <CategoryPage
    title="Vue 3"
    description="Термины и концепции фреймворка Vue.js версии 3"
    :terms="vue3Terms"
    color="#42b883"
    category-name="vue3"
    data-type="html"
  />
</template>
