<template>
    <section class="hero" aria-labelledby="hero-heading">
        <div class="container hero__inner">
            <div class="hero__content">
                <div class="pill hero__badge reveal">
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
                <div class="hero-video">
                    <button v-if="!playing" type="button" class="demo-cover"
                        aria-label="Play SynApp product demo on YouTube" @click="playing = true">
                        <img class="demo-cover__logo" src="/full_white.svg" alt="" />
                        <span class="demo-cover__play">
                            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M6 4a1 1 0 0 1 1.5-.86l13 8a1 1 0 0 1 0 1.72l-13 8A1 1 0 0 1 6 20z" />
                            </svg>
                            Watch demo
                        </span>
                        <img class="demo-cover__screen" src="/images/the-solution.webp" alt="" />
                    </button>
                    <iframe v-else class="hero-video__frame"
                        src="https://www.youtube-nocookie.com/embed/ZgkF4rOarx0?autoplay=1&amp;playsinline=1"
                        title="SynApp product demo" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="hero-social" role="group" aria-label="SynApp on social media">
                    <a
                        v-for="link in socialLinks"
                        :key="link.id"
                        :href="link.href"
                        :class="`hero-social__link hero-social__link--${link.id}`"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path :d="link.path"/>
                        </svg>
                        <span>{{ link.label }}</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const playing = ref(false)

const socialLinks = [
    {
        id: 'x',
        label: 'Follow on X',
        href: 'https://x.com/SynAppX',
        path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'
    },
    {
        id: 'linkedin',
        label: 'Follow on LinkedIn',
        href: 'https://www.linkedin.com/company/synappus/',
        path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'
    }
]
</script>

<style scoped>
.hero {
    position: relative;
    padding-top: clamp(6rem, 11vw, 9rem);
    padding-bottom: var(--section-space-lg);
    border-bottom: 1px solid var(--color-border);
    overflow: hidden;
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
        grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
    }
}

.hero__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-6);
}

/* Badge (corporate blue -> pink) */
.hero__badge {
    align-self: flex-start;
    gap: .65rem;
    padding: .5rem 1rem;
    color: white;
    border-color: transparent;
    background: linear-gradient(100deg, #13324c, #302038) padding-box,
                linear-gradient(100deg, #2596ce, #b04786) border-box;
    box-shadow: 0 0 24px rgba(49, 163, 243, .14);
}
.hero__badge::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--color-action);
    box-shadow: 0 0 10px var(--color-action);
}
.hero__headline {
    font-size: clamp(2.1rem, 4.25vw, 3.55rem);
    letter-spacing: -0.045em;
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
    background: var(--color-action);
    color: var(--color-bg);
}

.hero-btn--primary:hover {
    background: var(--color-action-hover);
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
    color: var(--color-text-muted);
    letter-spacing: 0.01em;
}

/* Media */
.hero__media {
    width: 100%;
}

/* Social links under the video */
.hero-social {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--space-4);
}

.hero-social__link {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2);
    padding: .6rem 1rem;
    font-size: var(--text-base);
    font-weight: 550;
    color: #fff;
    text-decoration: none;
    border: 1px solid transparent;
    border-radius: var(--radius-md);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hero-social__link svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.hero-social__link:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
}

/* Brand-colored buttons with a matching glow */
.hero-social__link--x { background: #050912; box-shadow: 0 4px 18px #ffffff12; border-color: var(--color-border-strong); }
.hero-social__link--linkedin { background: #0a66c2; box-shadow: 0 4px 20px #0a66c242; }
.hero-social__link:hover { border-color: var(--color-action); }
.hero-social { margin-top: var(--space-5); }
@media (max-width: 480px) {
    .hero-social { gap: .6rem; }
    .hero-social__link { padding: .8rem .65rem; font-size: .85rem; }
}
.hero-video {
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: var(--radius-lg);
    background: #000;
    box-shadow: 0 12px 36px rgba(0,0,0,.18);
}
.demo-cover {
    position: absolute;
    inset: 0;
    container-type: inline-size;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    padding-left: 6%;
    background:
        radial-gradient(ellipse at 70% 0%, #753269, transparent 62%),
        radial-gradient(ellipse at 0% 100%, #104b70, transparent 68%),
        #0c1428;
}
.demo-cover:focus-visible { outline-offset: -4px; }
.demo-cover__logo { width: 34cqw; }
.demo-cover__play {
    display: inline-flex;
    align-items: center;
    gap: 1.4cqw;
    margin-top: 5cqw;
    padding: 2cqw 3.2cqw;
    border-radius: 999px;
    background: white;
    color: var(--color-bg);
    font-size: clamp(12px, 3.1cqw, 18px);
    font-weight: 650;
    transition: background-color .2s ease;
}
.demo-cover__play svg { width: 1.1em; }
.demo-cover:hover .demo-cover__play { background: var(--color-action-hover); }
.demo-cover__screen {
    position: absolute;
    top: 10%;
    left: 47%;
    width: 74cqw;
    border: 1px solid #ffffff36;
    border-radius: 2cqw;
    box-shadow: 0 2cqw 7cqw #03091980;
}
.hero-video__frame {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
}
@media (max-width: 1023px) {
    .hero__inner { max-width: 720px; gap: 24px; }
    .hero__content { gap: 16px; }
    .hero-btn { padding: .8rem 1rem; }
}
@media (max-width: 370px) {
    .hero__actions, .hero-social { gap: .5rem; }
    .hero-btn, .hero-social__link {
        padding: .7rem .55rem;
        font-size: .79rem;
        gap: .35rem;
        min-height: 44px;
    }
    .hero-social__link svg { width: 16px; }
}

.hero__media {
    position: relative;
    isolation: isolate;
}
/* Keep the glow behind the iframe so it never covers the player controls. */
.hero__media::before {
    content: '';
    position: absolute;
    z-index: -1;
    pointer-events: none;
    /* Fade every ellipse to transparent before the layer or section ends. */
    inset: -90px -32% -36px;
    background:
        radial-gradient(ellipse 32% 40% at 67% 41%, rgba(244, 77, 170, .24), transparent),
        radial-gradient(ellipse 32% 44% at 33% 54%, rgba(16, 179, 255, .22), transparent),
        radial-gradient(ellipse 48% 48% at 50% 49%, rgba(132, 85, 255, .18), transparent);
    opacity: .18;
    transition: opacity .42s ease;
}
.hero__media:has(.hero-video:focus-within)::before { opacity: .85; }
@media (hover: hover) {
    .hero__media:has(.hero-video:hover)::before { opacity: .85; }
}
@media (prefers-reduced-motion: reduce) {
    .hero__media::before { transition: none; }
}
</style>
