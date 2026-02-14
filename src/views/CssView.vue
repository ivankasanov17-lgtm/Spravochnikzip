<script setup>
import CategoryPage from '@/components/CategoryPage.vue'
import { cssTerms } from '@/data/css-terms.js'
</script>

<template>
  <CategoryPage
    title="CSS"
    description="Термины и свойства каскадных таблиц стилей"
    :terms="cssTerms"
    color="#264de4"
    category-name="css"
    data-type="css"
  />
</template>
