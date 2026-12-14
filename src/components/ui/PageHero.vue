<template>
  <section class="page-hero">
    <div class="container page-hero__inner">
      <div class="pill reveal" :class="{ 'pill--pink': badgeVariant === 'pink' }">{{ badge }}</div>
      <h1 class="page-hero__title reveal reveal--delay-1">{{ title }}</h1>
      <p v-if="sub" class="page-hero__sub reveal reveal--delay-2">{{ sub }}</p>
      <div v-if="$slots.actions" class="page-hero__actions reveal reveal--delay-3">
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    badge: string
    badgeVariant?: 'blue' | 'pink'
    title: string
    sub?: string
  }>(),
  { badgeVariant: 'blue' }
)
</script>

<style scoped>
.page-hero {
  position: relative;
  padding-top: clamp(6.25rem, 10vw, 8rem);
  padding-bottom: var(--section-space-sm);
  overflow: hidden;
  text-align: center;
}

.page-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.page-hero__title {
  font-size: var(--text-5xl);
  letter-spacing: -0.04em;
  line-height: 1.05;
  max-width: 27ch;
  text-shadow: 0 4px 30px rgba(129, 158, 255, .16);
}

.page-hero__sub {
  font-size: var(--text-lg);
  color: var(--color-text-muted);
  max-width: 54ch;
  line-height: 1.65;
}

.page-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  justify-content: center;
  margin-top: var(--space-2);
}

</style>
