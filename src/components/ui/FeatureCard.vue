<template>
  <article class="feature-card reveal" :class="[`reveal--delay-${delay}`]">
    <div class="feature-card__top">
      <div class="feature-card__icon" v-html="icon" aria-hidden="true"></div>
      <span class="feature-card__motif" aria-hidden="true"><i></i><i></i><i></i></span>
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
  --card-accent: 56, 189, 248;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid rgba(var(--card-accent), .24);
  border-radius: var(--radius-xl);
  padding: clamp(1.5rem, 3vw, 2rem);
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
  background: radial-gradient(ellipse at 100% 0%, rgba(var(--card-accent), .12), transparent 65%), #101727;
  transition: border-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
}
.feature-card:nth-child(3n + 2) { --card-accent: 167, 139, 250; }
.feature-card:nth-child(3n) { --card-accent: 45, 212, 191; }
.feature-card::after {
  content: ''; position: absolute; inset: auto 2rem 0; height: 2px;
  background: linear-gradient(90deg, transparent, rgba(var(--card-accent), .8), transparent);
}
.feature-card:hover { border-color: rgba(var(--card-accent), .6); transform: translateY(-5px); box-shadow: 0 18px 48px rgba(0, 0, 0, .24); }
.feature-card__top { display: flex; align-items: center; justify-content: space-between; }
.feature-card__icon {
  width: 58px; height: 58px; display: grid; place-items: center; flex-shrink: 0;
  background: linear-gradient(145deg, rgba(var(--card-accent), .2), rgba(var(--card-accent), .04));
  border: 1px solid rgba(var(--card-accent), .35); border-radius: 18px;
  color: rgb(var(--card-accent)); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .08);
}
.feature-card__icon :deep(svg) { width: 27px; height: 27px; }
.feature-card__motif { display: flex; gap: 5px; align-items: flex-end; height: 28px; opacity: .55; }
.feature-card__motif i { width: 5px; border-radius: 3px; background: rgb(var(--card-accent)); height: 12px; }
.feature-card__motif i:nth-child(2) { height: 20px; }
.feature-card__motif i:nth-child(3) { height: 28px; }
.feature-card__title { font-size: var(--text-xl); font-weight: 700; color: var(--color-white); letter-spacing: -.025em; margin-bottom: var(--space-3); }
.feature-card__desc { font-size: var(--text-base); color: var(--color-text-muted); line-height: 1.75; }
@media (prefers-reduced-motion: reduce) { .feature-card { transition: none; } .feature-card:hover { transform: none; } }
</style>
