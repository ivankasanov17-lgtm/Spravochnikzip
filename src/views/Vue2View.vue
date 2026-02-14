<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { vue2Terms } from '@/data/vue2-terms.js'
</script>

<template>
  <CategoryPage
    title="Vue 2"
    description="Термины и концепции фреймворка Vue.js версии 2"
    :terms="vue2Terms"
    color="#42b883"
    category-name="vue2"
    data-type="html"
  />
</template>
