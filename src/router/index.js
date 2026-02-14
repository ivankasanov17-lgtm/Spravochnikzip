import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TermDetail from '../components/TermDetail.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/html',
      name: 'html',
      component: () => import('../views/HtmlView.vue')
    },
    {
      path: '/html/:termName',
      name: 'html-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/css',
      name: 'css',
      component: () => import('../views/CssView.vue')
    },
    {
      path: '/css/:termName',
      name: 'css-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/javascript',
      name: 'javascript',
      component: () => import('../views/JavaScriptView.vue')
    },
    {
      path: '/javascript/:termName',
      name: 'javascript-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/vue/:termName',
      name: 'vue-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/vue2',
      name: 'vue2',
      component: () => import('../views/Vue2View.vue')
    },
    {
      path: '/vue2/:termName',
      name: 'vue2-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/vue3',
      name: 'vue3',
      component: () => import('../views/Vue3View.vue')
    },
    {
      path: '/vue3/:termName',
      name: 'vue3-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/nuxt/:termName',
      name: 'nuxt-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/nuxt2',
      name: 'nuxt2',
      component: () => import('../views/Nuxt2View.vue')
    },
    {
      path: '/nuxt2/:termName',
      name: 'nuxt2-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/nuxt3',
      name: 'nuxt3',
      component: () => import('../views/Nuxt3View.vue')
    },
    {
      path: '/nuxt3/:termName',
      name: 'nuxt3-term',
      component: TermDetail,
      props: true
    },
    {
      path: '/nuxt4',
      name: 'nuxt4',
      component: () => import('../views/Nuxt4View.vue')
    },
    {
      path: '/nuxt4/:termName',
      name: 'nuxt4-term',
      component: TermDetail,
      props: true
    }
  ]
})

export default router
