<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { nuxt3Terms } from '@/data/nuxt3-terms.js'
</script>

<template>
  <CategoryPage
    title="Nuxt 3"
    description="Термины и концепции фреймворка Nuxt.js версии 3"
    :terms="nuxt3Terms"
    color="#00dc82"
    category-name="nuxt3"
    data-type="html"
  />
</template>
