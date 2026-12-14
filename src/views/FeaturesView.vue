<template>
    <div class="features-view">
        <PageHero
            badge="Full Feature Set"
            :title="t('features.hero_title')"
            :sub="t('features.hero_sub')"
        />

        <section class="section features-main" aria-label="Features">
            <div class="container">
                <nav aria-label="Jump to workflow" class="workflows">
                    <RouterLink v-for="group in featureGroups" :key="group.id" :to="{ hash: '#' + group.id }">{{ group.title }}</RouterLink>
                </nav>

                <div
                    v-for="(group, gi) in featureGroups"
                    :key="group.id"
                    class="feature-group"
                    :class="{ 'feature-group--alt': gi % 2 !== 0 }"
                    :id="group.id"
                >
                    <div class="feature-group__header reveal">
                        <span class="feature-group__index" aria-hidden="true">{{ String(gi + 1).padStart(2, '0') }} / EXPLORE</span>
                        <h2 class="feature-group__badge">{{ group.title }}</h2>
                        <p class="feature-group__desc">{{ group.description }}</p>
                    </div>

                    <div class="feature-group__items">
                        <article
                            v-for="(feature, fi) in group.features"
                            :key="feature.id"
                            class="feature-item reveal"
                            :class="[`reveal--delay-${(fi % 3) + 1}`, { 'feature-item--guide': feature.documentationLink }]"
                        >
                            <div class="feature-item__layout" :class="{ 'feature-item__layout--reverse': fi % 2 !== 0, 'feature-item__layout--text': feature.documentationLink }">
                                <div class="feature-item__content">
                                    <div class="feature-item__top">
                                        <div class="feature-item__icon" aria-hidden="true" v-html="feature.icon"></div>
                                        <span class="feature-item__number" aria-hidden="true">{{ String(fi + 1).padStart(2, '0') }}</span>
                                    </div>
                                    <h3 class="feature-item__title">{{ feature.title }}</h3>
                                    <p class="feature-item__desc">{{ feature.description }}</p>
                                    <p class="feature-item__detail">{{ feature.detail }}</p>
                                    <a v-if="feature.documentationLink" :href="feature.documentationLink" class="feature-item__link">Read the guide <span aria-hidden="true">↗</span></a>
                                </div>
                                <div v-if="!feature.documentationLink" class="feature-item__media">
                                    <div class="feature-item__window" aria-hidden="true"><span></span><span></span><span></span><span class="feature-item__window-label">SynApp / {{ feature.title }}</span></div>
                                    <ScreenshotPlaceholder :label="feature.screenshotLabel" ratio="13/9" :src="baseScreenShotPath + feature.id + '.png'" />
                                </div>
                            </div>
                        </article>
                    </div>
                </div>

                <!-- Mid-page CTA -->
                <div class="features-mid-cta reveal">
                    <div class="features-mid-cta__inner glass">
                        <div class="features-mid-cta__content">
                            <h3 class="features-mid-cta__title">Ready to see it in action?</h3>
                            <p class="features-mid-cta__sub">Book a personalized demo and see how SynApp fits your specific setup.</p>
                        </div>
                        <div class="features-mid-cta__actions">
                            <RouterLink to="/contact/" class="mid-cta-btn mid-cta-btn--primary">Book a Demo</RouterLink>
                            <RouterLink to="/pricing/" class="mid-cta-btn mid-cta-btn--ghost">See Pricing</RouterLink>
                        </div>
                    </div>
                </div>

                <!-- Roadmap note -->
                <div class="roadmap-note reveal">
                    <div class="roadmap-note__inner">
                        <p class="roadmap-note__text">
                            The public API and MCP server are available today. CRM integration (HubSpot / Salesforce), analytics, AI insights and webhooks are on the roadmap and are not included in the current product. <RouterLink to="/contact/">Reach out</RouterLink> if you have a specific requirement.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Final CTA -->
        <FinalCtaSection />
    </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import PageHero from '@/components/ui/PageHero.vue'
import ScreenshotPlaceholder from '@/components/ui/ScreenshotPlaceholder.vue'
import FinalCtaSection from '@/components/homepage/FinalCtaSection.vue'
import { featureGroups } from '@/data/features'
import { usePageMeta } from '@/composables/usePageMeta'
import { useRevealOnScroll } from '@/composables/useRevealOnScroll'

const { t } = useI18n()
const baseScreenShotPath = '/features/'
usePageMeta('features')
useRevealOnScroll()
</script>

<style scoped>
.features-main { padding-top: 0; }
.features-main .feature-group:first-of-type { padding-top: 0; }
.feature-group { --feature-accent: 56, 189, 248; padding-block: var(--section-space-sm); scroll-margin-top: 6rem; }
.feature-group:nth-child(3n + 2) { --feature-accent: 167, 139, 250; }
.feature-group:nth-child(3n) { --feature-accent: 45, 212, 191; }
.feature-group__header { margin-bottom: var(--space-8); max-width: 48rem; }
.feature-group__index { display: block; font-size: var(--text-xs); font-weight: 600; letter-spacing: .16em; color: rgb(var(--feature-accent)); margin-bottom: var(--space-4); }
.feature-group__badge { color: var(--color-white); font-size: clamp(1.8rem, 4vw, 2.75rem); letter-spacing: -.04em; line-height: 1.15; margin-bottom: var(--space-4); }
.feature-group__desc { font-size: var(--text-lg); color: var(--color-text-muted); line-height: 1.7; }
.feature-group__items { display: grid; gap: var(--space-6); }
.feature-item {
  min-width: 0; position: relative; border: 1px solid rgba(var(--feature-accent), .22); border-radius: var(--radius-xl);
  background: radial-gradient(ellipse at 0% 0%, rgba(var(--feature-accent), .09), transparent 65%), #101727;
  padding: clamp(1.25rem, 3vw, 2.5rem);
  transition: border-color 200ms ease, box-shadow 200ms ease;
}
.feature-item:hover { border-color: rgba(var(--feature-accent), .5); box-shadow: 0 16px 48px rgba(0, 0, 0, .18); }
.feature-item__layout { display: grid; gap: clamp(1.5rem, 3vw, 3rem); align-items: center; }
.feature-item__content { display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; }
.feature-item__top { display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-2); }
.feature-item__number { color: rgba(var(--feature-accent), .55); font-size: 2.25rem; font-weight: 700; letter-spacing: -.06em; }
.feature-item__icon { width: 56px; height: 56px; display: grid; place-items: center; background: linear-gradient(145deg, rgba(var(--feature-accent), .2), rgba(var(--feature-accent), .04)); border: 1px solid rgba(var(--feature-accent), .3); border-radius: 17px; color: rgb(var(--feature-accent)); }
.feature-item__icon :deep(svg) { width: 26px; height: 26px; }
.feature-item__title { font-size: clamp(1.4rem, 2.5vw, 1.9rem); font-weight: 700; color: var(--color-white); letter-spacing: -.03em; line-height: 1.25; }
.feature-item__desc { font-size: var(--text-base); color: var(--color-text-muted); line-height: 1.75; }
.feature-item__detail { font-size: var(--text-sm); color: var(--color-text-muted); line-height: 1.7; padding-top: var(--space-4); border-top: 1px solid var(--color-border); }
.feature-item__media { min-width: 0; border: 1px solid rgba(var(--feature-accent), .25); border-radius: var(--radius-lg); padding: 6px; background: rgba(5, 10, 20, .5); box-shadow: 0 16px 36px rgba(0, 0, 0, .25); }
.feature-item__window { display: flex; align-items: center; gap: 5px; padding: 8px 8px 14px; }
.feature-item__window > span:not(.feature-item__window-label) { width: 6px; height: 6px; border-radius: 50%; background: rgba(var(--feature-accent), .45); flex-shrink: 0; }
.feature-item__window-label { margin-left: 8px; font-size: .65rem; color: var(--color-text-muted); }
.feature-item__link { display: inline-flex; align-items: center; gap: var(--space-3); align-self: flex-start; color: rgb(var(--feature-accent)); font-weight: 600; padding-block: .5rem; text-decoration: underline; text-underline-offset: 4px; }
.feature-item__link:focus-visible { outline: 2px solid rgb(var(--feature-accent)); outline-offset: 4px; border-radius: 3px; }
@media (min-width: 768px) {
  .feature-group__items { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .feature-item:not(.feature-item--guide) { grid-column: 1 / -1; }
}
@media (min-width: 1024px) {
  .feature-item__layout:not(.feature-item__layout--text) { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); }
  .feature-item__layout--reverse .feature-item__media { grid-column: 1; grid-row: 1; }
  .feature-item__layout--reverse .feature-item__content { grid-column: 2; grid-row: 1; }
}
@media (prefers-reduced-motion: reduce) { .feature-item { transition: none; } }

/* Mid-page CTA */
.features-mid-cta {
    margin-block: clamp(3rem, 7vw, 6rem);
}

.features-mid-cta__inner {
    border-radius: var(--radius-xl);
    padding: clamp(var(--space-8), 5vw, var(--space-12));
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
    align-items: flex-start;
}

@media (min-width: 768px) {
    .features-mid-cta__inner {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }
}

.features-mid-cta__title {
    font-size: var(--text-2xl);
    font-weight: 700;
    letter-spacing: -0.03em;
    margin-bottom: var(--space-2);
}

.features-mid-cta__sub {
    font-size: var(--text-base);
    color: var(--color-text-muted);
    max-width: 48ch;
}

.features-mid-cta__actions {
    display: flex;
    gap: var(--space-3);
    flex-shrink: 0;
    flex-wrap: wrap;
}

.mid-cta-btn {
    display: inline-flex;
    align-items: center;
    padding: 0.75rem 1.5rem;
    border-radius: var(--radius-md);
    font-weight: 600;
    font-size: var(--text-sm);
    text-decoration: none;
    transition: all var(--transition-base);
    white-space: nowrap;
}

.mid-cta-btn--primary {
    background: var(--color-accent-blue);
    color: #fff;
    border: none;
}

.mid-cta-btn--primary:hover {
    background: #0c94d1;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(15,165,233,0.4);
}

.mid-cta-btn--ghost {
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    background: transparent;
}

.mid-cta-btn--ghost:hover {
    color: var(--color-white);
    border-color: var(--color-border-strong);
}

/* Roadmap note */
.roadmap-note {
    margin-bottom: clamp(2rem, 5vw, 4rem);
}

.roadmap-note__inner {
    display: flex;
    flex-direction: column;
    gap: var(--space-4);
    padding: var(--space-6);
    border: 1px dashed rgba(236, 71, 153, 0.2);
    border-radius: var(--radius-lg);
    background: rgba(236, 71, 153, 0.04);
}

@media (min-width: 768px) {
    .roadmap-note__inner {
        flex-direction: row;
        align-items: flex-start;
    }
}

.roadmap-note__text {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    line-height: 1.65;
}

.roadmap-note__text a {
    color: var(--color-accent-blue);
    font-weight: 500;
}

.workflows {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: .6rem;
    margin-bottom: 3rem;
}
.workflows a {
    padding: .65rem 1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    color: var(--color-text-muted);
}
.workflows a:hover, .workflows a:focus-visible {
    color: white;
    border-color: var(--color-accent-blue);
}
</style>
