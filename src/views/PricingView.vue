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
    <section class="section availability-section" aria-labelledby="included-heading">
      <div class="container">
        <div class="availability-heading">
          <span class="journey-eyebrow">One Enterprise offer. All the essentials.</span>
          <h2 id="included-heading">Included today</h2>
          <p>The tools to run your Telegram operations, organized around the way your team works.</p>
        </div>
        <div class="included-grid">
          <article v-for="(group, index) in includedFeatureGroups" :key="group.label" class="capability-card">
            <div class="capability-card__top">
              <span class="capability-card__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path :d="group.icon" /></svg></span>
              <span class="capability-card__index" aria-hidden="true">0{{ index + 1 }}</span>
            </div>
            <span class="capability-card__label">{{ group.label }}</span>
            <h3>{{ group.title }}</h3>
            <p class="capability-card__description">{{ group.description }}</p>
            <ul class="capability-list" role="list">
              <li v-for="feature in group.features" :key="feature"><svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8l3 3 7-7" /></svg><span>{{ feature }}</span></li>
            </ul>
          </article>
        </div>
        <aside class="roadmap-panel" aria-labelledby="roadmap-heading">
          <div class="roadmap-panel__intro">
            <span class="roadmap-badge">Looking ahead</span>
            <h3 id="roadmap-heading">On the roadmap</h3>
            <p>Planned capabilities, not included in the current product.</p>
          </div>
          <ul class="roadmap-list" role="list">
            <li v-for="feature in roadmapFeatures" :key="feature"><span class="roadmap-dot" aria-hidden="true"></span>{{ feature }}</li>
          </ul>
        </aside>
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
import { enterpriseOffer, includedFeatureGroups, roadmapFeatures } from '@/data/pricing'
import { usePageMeta } from '@/composables/usePageMeta'
usePageMeta('pricing')
</script>

<style scoped>
.enterprise-offer { padding: clamp(1.5rem, 5vw, 3rem); border-radius: var(--radius-xl); text-align: center; }
.offer-label { color: var(--color-accent-blue); font-weight: 700; }
h2 { color: var(--color-white); font-size: clamp(1.6rem, 4vw, 2.5rem); margin-bottom: var(--space-5); }
.offer-pilot { font-size: var(--text-xl); color: var(--color-white); }
.offer-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4); margin-top: var(--space-8); }
.offer-button { padding: 0.875rem 1.5rem; border-radius: var(--radius-md); background: var(--color-action); color: var(--color-bg); font-weight: 600; }
.offer-button--secondary { color: white; background: transparent; border: 1px solid var(--color-border-strong); }
.offer-button:focus-visible { outline: 2px solid white; outline-offset: 4px; }
.availability-heading { max-width: 42rem; margin: 0 auto var(--space-10); text-align: center; }
.availability-heading h2 { margin-bottom: var(--space-3); }
.availability-heading p { color: var(--color-text-muted); line-height: 1.75; }
.included-grid { display: grid; gap: var(--space-5); }
.capability-card { --capability-accent: 56, 189, 248; display: flex; flex-direction: column; min-width: 0; padding: clamp(1.5rem, 3vw, 2.25rem); border: 1px solid rgba(var(--capability-accent), .25); border-radius: var(--radius-xl); background: radial-gradient(ellipse at 100% 0, rgba(var(--capability-accent), .12), transparent 65%), #101727; transition: border-color 200ms ease, transform 200ms ease; }
.capability-card:nth-child(2) { --capability-accent: 167, 139, 250; }
.capability-card:nth-child(3) { --capability-accent: 45, 212, 191; }
.capability-card:nth-child(4) { --capability-accent: 244, 114, 182; }
.capability-card:hover { transform: translateY(-3px); border-color: rgba(var(--capability-accent), .55); }
.capability-card__top { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-6); }
.capability-card__icon { display: grid; place-items: center; width: 54px; height: 54px; color: rgb(var(--capability-accent)); border: 1px solid rgba(var(--capability-accent), .35); border-radius: 16px; background: rgba(var(--capability-accent), .1); }
.capability-card__icon svg { width: 25px; height: 25px; }
.capability-card__index { color: rgba(var(--capability-accent), .5); font-size: 2rem; font-weight: 700; letter-spacing: -.05em; }
.capability-card__label { font-size: var(--text-xs); font-weight: 600; color: rgb(var(--capability-accent)); margin-bottom: var(--space-3); }
.capability-card h3 { font-size: clamp(1.35rem, 2.5vw, 1.7rem); letter-spacing: -.03em; line-height: 1.3; }
.capability-card__description { color: var(--color-text-muted); line-height: 1.7; margin-bottom: var(--space-6); }
.capability-list { margin-top: auto; padding: var(--space-5) 0 0; border-top: 1px solid var(--color-border); list-style: none; display: grid; gap: var(--space-3); }
.capability-list li { display: flex; align-items: baseline; gap: .65rem; color: var(--color-white); font-size: var(--text-sm); line-height: 1.65; }
.capability-list svg { width: 16px; height: 16px; flex-shrink: 0; color: rgb(var(--capability-accent)); align-self: flex-start; margin-top: .3rem; }
.roadmap-panel { margin-top: var(--space-8); border: 1px dashed var(--color-border-strong); border-radius: var(--radius-xl); padding: clamp(1.5rem, 3vw, 2rem); display: grid; gap: var(--space-6); background: rgba(16, 23, 43, .45); }
.roadmap-badge { display: inline-block; font-size: var(--text-xs); color: var(--color-text-muted); border: 1px solid var(--color-border-strong); border-radius: 999px; padding: .3rem .65rem; margin-bottom: var(--space-4); }
.roadmap-panel h3 { font-size: var(--text-xl); }
.roadmap-panel p { color: var(--color-text-muted); font-size: var(--text-sm); line-height: 1.7; max-width: 34ch; }
.roadmap-list { list-style: none; padding: 0; display: grid; gap: var(--space-3); align-content: center; }
.roadmap-list li { display: flex; align-items: center; gap: .65rem; padding: .8rem 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-md); color: var(--color-text-muted); font-size: var(--text-sm); }
.roadmap-dot { width: 7px; height: 7px; border: 1px solid currentColor; border-radius: 50%; flex-shrink: 0; }
@media (min-width: 768px) { .included-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .roadmap-panel { grid-template-columns: 1fr 1.5fr; } .roadmap-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (prefers-reduced-motion: reduce) { .capability-card { transition: none; } .capability-card:hover { transform: none; } }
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
  .pilot-steps { grid-template-columns: repeat(3, 1fr); }
}
</style>
