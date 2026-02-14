<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  term: {
    type: Object,
    required: true
  },
  categoryName: {
    type: String,
    required: true
  }
})

const router = useRouter()

const goToTermDetail = () => {
  router.push(`/${props.categoryName}/${encodeURIComponent(props.term.name)}`)
}
</script>

<template>
  <div class="term-card" @click="goToTermDetail">
    <div class="term-header">
      <h3>{{ term.name }}</h3>
    </div>
  </div>
</template>

<style scoped>
.term-card {
  background: #1a1a2e;
  border-radius: 8px;
  margin-bottom: 1rem;
  overflow: hidden;
  border: 1px solid #2d2d44;
  transition: all 0.3s;
  cursor: pointer;
}

.term-header {
  padding: 1rem;
  cursor: pointer;
}

.term-header:hover {
  background: #2d2d44;
}

.term-header h3 {
  color: #42b883;
  font-size: 1.1rem;
}
</style>
