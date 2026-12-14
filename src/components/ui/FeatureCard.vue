<template>
  <article class="feature-card reveal" :class="[`reveal--delay-${delay}`]">
    <div class="feature-card__top">
      <div class="feature-card__icon" v-html="icon" aria-hidden="true"></div>
    </div>
    <div class="feature-card__body">
      <h3 class="feature-card__title">{{ title }}</h3>
      <p class="feature-card__desc">{{ description }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    description: string
    icon: string
    delay?: number
  }>(),
  { delay: 1 }
)
</script>

<style scoped>
.feature-card {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: linear-gradient(145deg, var(--color-surface-2), var(--color-surface) 65%);
}
.feature-card__icon { color: var(--color-action); }
.feature-card__icon :deep(svg) { width: 24px; height: 24px; }
.feature-card__title { font-size: var(--text-lg); font-weight: 700; color: var(--color-white); letter-spacing: -.025em; margin-bottom: var(--space-3); }
.feature-card__desc { font-size: var(--text-base); color: var(--color-text-muted); line-height: 1.75; }
.feature-card:nth-child(3n + 2) .feature-card__icon { color: rgb(var(--mint-rgb)); }
.feature-card:nth-child(3n) .feature-card__icon { color: rgb(var(--violet-rgb)); }
</style>
