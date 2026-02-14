<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { javascriptTerms } from '@/data/javascript-terms.js'
</script>

<template>
  <CategoryPage
    title="JavaScript"
    description="Термины и концепции языка JavaScript"
    :terms="javascriptTerms"
    color="#f7df1e"
    category-name="javascript"
    data-type="JavaScript"
  />
</template>
