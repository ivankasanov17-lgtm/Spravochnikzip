<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { htmlTerms } from '@/data/html-terms.js'
</script>

<template>
  <CategoryPage
    title="HTML"
    description="Термины и концепции языка разметки гипертекста"
    :terms="htmlTerms"
    color="#e34c26"
    category-name="html"
    data-type="html"
  />
</template>
