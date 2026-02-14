<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { nuxt2Terms } from '@/data/nuxt2-terms.js'
</script>

<template>
  <CategoryPage
    title="Nuxt 2"
    description="Термины и концепции фреймворка Nuxt.js версии 2"
    :terms="nuxt2Terms"
    color="#00dc82"
    category-name="nuxt2"
    data-type="html"
  />
</template>
