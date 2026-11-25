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
        <div class="journey-intro">
          <span class="journey-eyebrow">From first conversation to everyday operations</span>
          <h2 id="pilot-steps-heading">How it works</h2>
          <p>See the fit. Prove the value. Make it yours.</p>
        </div>
        <ol class="pilot-steps" role="list">
          <li class="pilot-step">
            <div class="step-top"><span class="step-number" aria-hidden="true">01</span><span class="step-label">Explore</span></div>
            <h3>See your workflow in action</h3>
            <p>Walk through your chats, access workflows and deployment needs in a tailored demo.</p>
            <div class="step-outcome"><span aria-hidden="true">↗</span> A clear plan for your team</div>
          </li>
          <li class="pilot-step pilot-step--featured">
            <div class="step-top"><span class="step-number" aria-hidden="true">02</span><span class="step-label">30-day paid pilot</span></div>
            <h3>Put SynApp to work</h3>
            <p>Run a focused pilot with agreed scope and success criteria. See how it fits your day-to-day operations.</p>
            <div class="step-outcome"><span aria-hidden="true">✓</span> Evaluate against your goals</div>
          </li>
          <li class="pilot-step">
            <div class="step-top"><span class="step-number" aria-hidden="true">03</span><span class="step-label">Go live</span></div>
            <h3>Your setup. Your next step.</h3>
            <p>Move to a contract and run SynApp hosted by us or on your own servers.</p>
            <div class="step-outcome"><span aria-hidden="true">↗</span> Hosted or on-premise</div>
          </li>
        </ol>
        <div class="journey-cta"><RouterLink to="/contact/" class="offer-button">Let’s start with a demo <span aria-hidden="true">→</span></RouterLink></div>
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
.journey-intro { text-align: center; max-width: 42rem; margin: 0 auto var(--space-10); }
.journey-eyebrow { display: block; color: var(--color-accent-blue); font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-4); }
.journey-intro h2 { margin-bottom: var(--space-3); }
.pilot-steps { display: grid; gap: var(--space-5); padding: 0; list-style: none; }
.pilot-step { position: relative; display: flex; flex-direction: column; margin: 0; padding: clamp(1.5rem, 3vw, 2rem); border: 1px solid var(--color-border-strong); border-radius: var(--radius-xl); background: linear-gradient(145deg, rgba(20, 34, 60, .8), rgba(8, 11, 23, .65)); }
.pilot-step--featured { border-color: rgba(15, 165, 233, .55); background: linear-gradient(145deg, rgba(15, 165, 233, .18), rgba(20, 34, 60, .8)); box-shadow: 0 12px 48px rgba(15, 165, 233, .08); }
.step-top { display: flex; align-items: center; flex-wrap: wrap; gap: var(--space-3); margin-bottom: var(--space-8); }
.step-number { font-size: 2.5rem; line-height: 1; font-weight: 700; letter-spacing: -.06em; color: var(--color-accent-blue); }
.step-label { font-size: var(--text-xs); color: var(--color-text-muted); border: 1px solid var(--color-border-strong); border-radius: 999px; padding: .35rem .65rem; }
.pilot-step h3 { font-size: var(--text-xl); line-height: 1.35; }
.pilot-step p { flex: 1; line-height: 1.7; }
.step-outcome { display: flex; gap: .65rem; align-items: baseline; margin-top: var(--space-8); padding-top: var(--space-5); border-top: 1px solid var(--color-border); color: var(--color-white); font-size: var(--text-sm); }
.step-outcome span { color: var(--color-accent-blue); }
.journey-cta { display: flex; justify-content: center; margin-top: var(--space-8); text-align: center; }
h3 { color: var(--color-white); margin-bottom: var(--space-3); }
@media (min-width: 768px) {
  .availability-grid { grid-template-columns: 1fr 1fr; }
  .pilot-steps { grid-template-columns: repeat(3, 1fr); }
}
</style>
