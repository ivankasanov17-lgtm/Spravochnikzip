<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { nuxt4Terms } from '@/data/nuxt4-terms.js'
</script>

<template>
  <CategoryPage
    title="Nuxt 4"
    description="Термины и концепции фреймворка Nuxt.js версии 4"
    :terms="nuxt4Terms"
    color="#00dc82"
    category-name="nuxt4"
    data-type="html"
  />
</template>
