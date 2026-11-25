<template>
  <div class="pricing-view">
    <PageHero badge="Pricing" title="Enterprise, Built Around Your Team"
      sub="Start with a paid pilot, then move to a contract that fits your deployment." />
    <section class="section" aria-labelledby="enterprise-heading">
      <div class="container container--narrow">
        <div class="enterprise-offer glass">
          <p class="offer-label">Enterprise</p>
          <h2 id="enterprise-heading">{{ enterpriseOffer.price }}</h2>
          <p class="offer-pilot">{{ enterpriseOffer.pilot }}</p>
          <p>{{ enterpriseOffer.deployment }}</p>
          <div class="offer-actions">
            <RouterLink to="/contact/" class="offer-button">Book a demo</RouterLink>
            <RouterLink to="/contact/" class="offer-button offer-button--secondary">Start a pilot</RouterLink>
          </div>
        </div>
      </div>
    </section>
    <section class="section" aria-label="Feature availability">
      <div class="container availability-grid">
        <div class="availability-panel">
          <h2>Included today</h2>
          <ul><li v-for="feature in includedFeatures" :key="feature">{{ feature }}</li></ul>
        </div>
        <div class="availability-panel">
          <h2>On the roadmap</h2>
          <p>Planned capabilities, not included in the current product.</p>
          <ul><li v-for="feature in roadmapFeatures" :key="feature">{{ feature }}</li></ul>
        </div>
      </div>
    </section>
    <section class="section" aria-labelledby="pilot-steps-heading">
      <div class="container">
        <h2 id="pilot-steps-heading">How it works</h2>
        <ol class="pilot-steps">
          <li><h3>Demo</h3><p>Walk through your chats, access workflows and deployment needs with our team.</p></li>
          <li><h3>30-day pilot</h3><p>Run a paid pilot with agreed scope and success criteria.</p></li>
          <li><h3>Go live</h3><p>Move to a contract and run SynApp hosted by us or on your own servers.</p></li>
        </ol>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import { enterpriseOffer, includedFeatures, roadmapFeatures } from '@/data/pricing'
import { usePageMeta } from '@/composables/usePageMeta'
usePageMeta('pricing')
</script>

<style scoped>
.enterprise-offer { padding: clamp(1.5rem, 5vw, 3rem); border-radius: var(--radius-xl); text-align: center; }
.offer-label { color: var(--color-accent-blue); font-weight: 700; }
h2 { color: var(--color-white); font-size: clamp(1.6rem, 4vw, 2.5rem); margin-bottom: var(--space-5); }
.offer-pilot { font-size: var(--text-xl); color: var(--color-white); }
.offer-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4); margin-top: var(--space-8); }
.offer-button { padding: 0.875rem 1.5rem; border-radius: var(--radius-md); background: var(--color-accent-blue); color: white; font-weight: 600; }
.offer-button--secondary { background: transparent; border: 1px solid var(--color-border-strong); }
.offer-button:focus-visible { outline: 2px solid white; outline-offset: 4px; }
.availability-grid { display: grid; gap: var(--space-8); }
.availability-panel { padding: var(--space-6); border: 1px solid var(--color-border); border-radius: var(--radius-lg); }
ul { padding-left: 1.25rem; list-style: disc; }
li { margin-top: var(--space-3); }
.pilot-steps { display: grid; gap: var(--space-8); padding-left: 1.5rem; list-style: decimal; }
h3 { color: var(--color-white); margin-bottom: var(--space-3); }
@media (min-width: 768px) {
  .availability-grid { grid-template-columns: 1fr 1fr; }
  .pilot-steps { grid-template-columns: repeat(3, 1fr); }
}
</style>
