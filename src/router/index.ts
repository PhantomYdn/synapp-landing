import { createRouter, type RouterHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

export function createSiteRouter(history: RouterHistory) {
  return createRouter({
    history,
    routes: [
      {
        path: '/',
        name: 'home',
        component: HomeView,
      },
      {
        path: '/features/',
        name: 'features',
        component: () => import('@/views/FeaturesView.vue'),
      },
      {
        path: '/pricing/',
        name: 'pricing',
        component: () => import('@/views/PricingView.vue'),
      },
      {
        path: '/contact/',
        name: 'contact',
        component: () => import('@/views/ContactView.vue'),
      },
      {
        path: '/privacy-policy/',
        name: 'privacy',
        component: () => import('@/views/PrivacyPolicyView.vue'),
      },
      {
        path: '/:pathMatch(.*)*',
        component: () => import('@/views/NotFoundView.vue'),
      },
    ],
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, top: to.name === 'features' ? 96 : 0, behavior: 'smooth' }
      return { top: 0, behavior: 'smooth' }
    },
  })
}
