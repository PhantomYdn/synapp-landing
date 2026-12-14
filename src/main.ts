import { createWebHistory } from 'vue-router'
import { createSiteApp } from './app'
import './assets/styles/tokens.css'
import './assets/styles/base.css'
import './assets/styles/utilities.css'
import './assets/styles/animations.css'

// A static preview server may serve the homepage as a fallback for unknown URLs.
const canonicalUrl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
const canHydrate = !canonicalUrl || new URL(canonicalUrl).pathname === location.pathname
const { app, router } = createSiteApp(createWebHistory(), import.meta.env.PROD && canHydrate)
router.isReady().then(() => app.mount('#app'))
