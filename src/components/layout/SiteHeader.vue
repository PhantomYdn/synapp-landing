<template>
    <header class="site-header" @keydown.esc="closeMenu">
        <div class="container site-header__inner">
            <RouterLink to="/" class="site-header__logo" aria-label="SynApp — Home">
                <img src="/full_white.svg" alt="SynApp Logo" class="logo-icon" aria-hidden="true"/>
            </RouterLink>

            <nav class="site-header__nav" aria-label="Primary navigation">
                <RouterLink to="/" class="nav-link">{{ t('nav.home') }}</RouterLink>
                <RouterLink to="/features/" class="nav-link">{{ t('nav.features') }}</RouterLink>
                <RouterLink to="/pricing/" class="nav-link">{{ t('nav.pricing') }}</RouterLink>
                <a href="/docs/" class="nav-link">{{ t('nav.docs') }}</a>
                <RouterLink to="/contact/" class="nav-link">{{ t('nav.contact') }}</RouterLink>
            </nav>

            <div class="site-header__actions">
                <RouterLink to="/contact/" class="btn btn--primary btn--sm">
                    {{ t('nav.cta') }}
                </RouterLink>

                <button
                    class="mobile-toggle" ref="toggle"
                    :aria-expanded="menuOpen"
                    aria-controls="mobile-menu"
                    aria-label="Toggle navigation menu"
                    @click="menuOpen = !menuOpen"
                >
          <span class="hamburger" :class="{ 'hamburger--open': menuOpen }">
            <span></span><span></span><span></span>
          </span>
                </button>
            </div>
        </div>

        <MobileMenu :open="menuOpen" id="mobile-menu" @close="menuOpen = false"/>
    </header>
</template>

<script setup lang="ts">
import {ref, onMounted, onUnmounted} from 'vue'
import {useI18n} from 'vue-i18n'
import MobileMenu from './MobileMenu.vue'

const {t} = useI18n()
const menuOpen = ref(false)
const toggle = ref<HTMLButtonElement>()
function closeMenu() {
    if (!menuOpen.value) return
    menuOpen.value = false
    toggle.value?.focus()
}
function checkWidth() {
    if (window.innerWidth >= 768) menuOpen.value = false
}
onMounted(() => window.addEventListener('resize', checkWidth))
onUnmounted(() => window.removeEventListener('resize', checkWidth))
</script>

<style scoped>
.site-header {
    position: fixed;
    inset: 0 0 auto;
    z-index: calc(var(--z-overlay) + 10);
    background: var(--color-surface);
    border-bottom: 1px solid var(--color-border);
}
.site-header__inner, .site-header__actions, .site-header__nav {
    display: flex;
    align-items: center;
    gap: 8px;
}
.site-header__inner { min-height: 68px; gap: clamp(12px, 3vw, 44px); }
.logo-icon { width: clamp(104px, 33vw, 180px); }
.site-header__actions { margin-left: auto; }
.nav-link, .btn, .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 14px;
    border-radius: var(--radius-md);
    font-size: .875rem;
    font-weight: 550;
    color: var(--color-text-muted);
    white-space: nowrap;
}
.nav-link:hover, .nav-link.router-link-active, .mobile-toggle:hover {
    color: var(--color-action-hover);
    background: #193047;
}
.btn { color: var(--color-bg); background: var(--color-action); font-weight: 650; }
.btn:hover { background: var(--color-action-hover); }
.mobile-toggle { display: none; width: 40px; padding: 0; border: 1px solid var(--color-border-strong); }
@media (max-width: 930px) {
    .logo-icon { max-width: 145px; }
    .nav-link { padding: 0 8px; }
    .site-header__nav { gap: 2px; }
}
@media (max-width: 767px) {
    .mobile-toggle { display: flex; }
    .site-header__nav { display: none; }
    .btn { padding: 0 10px; font-size: .8rem; }
    .site-header__inner { min-height: 60px; }
}
.hamburger {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 18px;
}

.hamburger span {
    display: block;
    height: 1.5px;
    background: var(--color-white);
    border-radius: 2px;
    transition: all var(--transition-base);
    transform-origin: center;
}

.hamburger--open span:nth-child(1) {
    transform: translateY(5.5px) rotate(45deg);
    background: var(--color-white) !important;
}

.hamburger--open span:nth-child(2) {
    opacity: 0;
    transform: scaleX(0);
}

.hamburger--open span:nth-child(3) {
    transform: translateY(-5.5px) rotate(-45deg);
    background: var(--color-white) !important;
}
</style>
