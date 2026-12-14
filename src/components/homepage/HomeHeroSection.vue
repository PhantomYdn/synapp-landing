<template>
    <section class="hero" aria-labelledby="hero-heading">
        <!-- Background elements -->
        <div class="hero__bg" aria-hidden="true">
            <div class="hero__orb hero__orb--blue"></div>
            <div class="hero__orb hero__orb--pink"></div>
            <div class="hero__grid"></div>
        </div>

        <div class="container hero__inner">
            <div class="hero__content">
                <div class="pill hero__badge reveal">
                    <span class="hero__badge-dot" aria-hidden="true"></span>
                    <span class="hero__badge-text">Telegram for operations teams</span>
                </div>

                <h1 id="hero-heading" class="hero__headline reveal reveal--delay-1">
                    Manage Telegram access <span class="gradient-text">across every chat</span>
                </h1>

                <p class="hero__sub reveal reveal--delay-2">{{ t('home.hero.sub') }}</p>

                <div class="hero__actions reveal reveal--delay-3">
                    <RouterLink to="/contact/" class="hero-btn hero-btn--primary">
                        {{ t('home.hero.cta_primary') }}
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M3 8h10M9 4l4 4-4 4"/>
                        </svg>
                    </RouterLink>
                    <RouterLink to="/features/" class="hero-btn hero-btn--ghost">
                        {{ t('home.hero.cta_secondary') }}
                    </RouterLink>
                </div>

                <div class="hero__trust reveal reveal--delay-4">
                    <span class="trust-dot" aria-hidden="true"></span>
                    <span class="trust-text">Start with a 30-day paid pilot</span>
                </div>
            </div>

            <div class="hero__media reveal reveal--delay-2">
                <div class="tour" role="group" aria-label="Product previews">
                    <button v-for="(_, name) in previews" :key="name" type="button"
                        :aria-pressed="active === name" @click="active = name">{{ name }}</button>
                </div>
                <ScreenshotPlaceholder v-if="active !== 'Video'" :src="previews[active]" ratio="13/9"
                    :label="active + ' in SynApp — enlarge screenshot'" />
                <div v-else class="hero-video">
                    <iframe class="hero-video__frame" src="https://www.youtube-nocookie.com/embed/ZgkF4rOarx0"
                        title="SynApp product demo" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import ScreenshotPlaceholder from '@/components/ui/ScreenshotPlaceholder.vue'

const { t } = useI18n()
const previews = {
    Chats: '/features/chats-table.png',
    People: '/features/users-table.png',
    Broadcast: '/features/broadcasts.png',
    Video: '',
}
const active = ref<keyof typeof previews>('Chats')
</script>

<style scoped>
.hero {
    position: relative;
    padding-top: clamp(6rem, 11vw, 9rem);
    padding-bottom: var(--section-space);
    overflow: hidden;
}

/* Background */
.hero__bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
}

.hero__grid {
    position: absolute;
    inset: 0;
    background-image:
        linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 100%);
}

.hero__orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(100px);
}

.hero__orb--blue {
    width: 700px;
    height: 700px;
    top: -300px;
    left: -100px;
    background: rgba(15, 165, 233, 0.12);
    animation: pulseGlow 6s ease-in-out infinite;
}

.hero__orb--pink {
    width: 500px;
    height: 500px;
    top: -200px;
    right: -80px;
    background: rgba(236, 71, 153, 0.09);
    animation: pulseGlow 8s ease-in-out infinite reverse;
}

/* Layout */
.hero__inner {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 4%;
    align-items: center;
}

@media (min-width: 1024px) {
    .hero__inner {
        grid-template-columns: minmax(0, 4fr) minmax(0, 6fr);
    }
}

.hero__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
}

/* Badge (corporate blue -> pink) */
.hero__badge {
    position: relative;
    align-self: flex-start;
    width: fit-content;
    max-width: 100%;
    display: inline-flex;
    align-items: center;
    gap: var(--space-3);
    padding: 0.7rem 1.4rem;
    border: 0;
    border-radius: 999px;
    font-family: var(--font-heading);
    font-size: clamp(0.9rem, 1.3vw, 1.0625rem);
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: 0.005em;
    color: var(--color-white);
    background: linear-gradient(90deg, rgba(15, 165, 233, 0.16), rgba(236, 71, 153, 0.11));
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow:
        0 0 36px -10px rgba(15, 165, 233, 0.5),
        0 0 36px -14px rgba(236, 71, 153, 0.4);
}

/* Gradient border */
.hero__badge::before {
    content: '';
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: inherit;
    background: linear-gradient(90deg, rgba(15, 165, 233, 0.85), rgba(236, 71, 153, 0.7));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
    pointer-events: none;
}

.hero__badge-dot {
    width: 10px;
    height: 10px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--color-accent-blue);
    box-shadow: 0 0 12px rgba(15, 165, 233, 0.9);
}

.hero__headline {
    font-size: clamp(2.5rem, 4.65vw, 4rem);
    letter-spacing: -0.03em;
    line-height: 1.06;
    font-weight: 700;
    padding-right: 0.08em;
}

.hero__sub {
    font-size: var(--text-lg);
    color: var(--color-text-muted);
    line-height: 1.65;
    max-width: 46ch;
}

.hero__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);
    align-items: center;
}

/* Buttons */
.hero-btn {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    font-family: var(--font-body);
    font-weight: 600;
    font-size: var(--text-base);
    text-decoration: none;
    padding: 0.875rem 1.75rem;
    border-radius: var(--radius-md);
    transition: all var(--transition-base);
    white-space: nowrap;
}

.hero-btn svg {
    width: 16px;
    height: 16px;
    transition: transform var(--transition-fast);
}

.hero-btn--primary {
    background: var(--color-accent-blue);
    color: #fff;
}

.hero-btn--primary:hover {
    background: #0c94d1;
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(15, 165, 233, 0.45);
}

.hero-btn--primary:hover svg {
    transform: translateX(3px);
}

.hero-btn--ghost {
    color: var(--color-text-muted);
    border: 1px solid var(--color-border);
    background: transparent;
}

.hero-btn--ghost:hover {
    color: var(--color-white);
    border-color: var(--color-border-strong);
    transform: translateY(-1px);
}

/* Trust line */
.hero__trust {
    display: flex;
    align-items: center;
    gap: var(--space-3);
}

.trust-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-accent-blue);
    flex-shrink: 0;
    box-shadow: 0 0 8px rgba(15, 165, 233, 0.6);
}

.trust-text {
    font-size: var(--text-xs);
    color: var(--color-text-faint);
    letter-spacing: 0.01em;
}

/* Media */
.hero__media {
    width: 100%;
}

.tour {
    display: flex;
    gap: 4px;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--color-border);
}
.tour button {
    background: transparent;
    border: 0;
    border-bottom: 2px solid transparent;
    color: var(--color-text-muted);
    font: inherit;
    font-size: clamp(.8rem, 2vw, .95rem);
    padding: 12px clamp(4px, 1.2vw, 18px);
    cursor: pointer;
}
.tour button:hover, .tour button[aria-pressed=true] {
    color: white;
    border-color: var(--color-accent-blue);
}
.hero-video {
    position: relative;
    aspect-ratio: 13 / 9;
    background: black;
}
.hero-video__frame { width: 100%; height: 100%; border: 0; }
@media (max-width: 1023px) {
    .hero__inner { max-width: 720px; gap: 24px; }
    .hero__content { gap: 16px; }
    .hero-btn { padding: .8rem 1rem; }
}
@media (prefers-reduced-motion: reduce) {
    .hero__orb { animation: none; }
}

@keyframes pulseGlow {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
}
</style>