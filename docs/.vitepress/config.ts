import { defineConfig } from 'vitepress'
import { SITE_URL, SOCIAL_IMAGE } from '../../src/site'

// Docs are served under https://<site>/docs/ alongside the main Vue landing site.
// The static output is emitted into the main app's dist/docs so nginx serves both.
export default defineConfig({
  title: 'SynApp Docs',
  description: 'Documentation for SynApp — manage your Telegram groups and channels from one console.',
  lang: 'en-US',

  base: '/docs/',
  outDir: '../dist/docs',

  cleanUrls: false,  appearance: 'dark',

  transformHead({ pageData }) {
    if (pageData.relativePath === '404.md') return []
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const canonical = `${SITE_URL}/docs/${path}`
    const title = pageData.title ? `${pageData.title} | SynApp Docs` : 'SynApp Docs'
    const description = pageData.description || 'Learn how to manage Telegram chats, users, invitations, and automation with SynApp.'
    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'SynApp' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:image', content: SOCIAL_IMAGE }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: SOCIAL_IMAGE }],
    ]
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/favicon.svg' }],
  ],

  themeConfig: {
    logo: { light: '/full_black.svg', dark: '/full_white.svg' },    siteTitle: 'Docs',

    nav: [
      { text: 'User Guide', link: '/user_guide' },
      { text: 'Use Cases', link: '/use_cases' },
      { text: 'Website', link: SITE_URL },
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Mini App setup', link: '/mini_app' },
          { text: 'Message editor', link: '/message_editor' },
          { text: 'Search and filters', link: '/search' },
          { text: 'API tokens and AI assistants', link: '/integrations' },
        ],
      },
      {
        text: 'User Guide',
        link: '/user_guide',
        collapsed: false,
        items: [
          { text: 'Core concepts', link: '/user_guide#core-concepts' },
          { text: 'Signing in', link: '/user_guide#signing-in' },
          { text: 'The interface at a glance', link: '/user_guide#the-interface-at-a-glance' },
          { text: 'Page overview', link: '/user_guide#page-overview' },
          { text: 'Chats', link: '/user_guide#chats' },
          { text: 'Chat details', link: '/user_guide#chat-details' },
          { text: 'Users', link: '/user_guide#users' },
          { text: 'User details', link: '/user_guide#user-details' },
          { text: 'Admins', link: '/user_guide#admins' },
          { text: 'Rules', link: '/user_guide#rules' },
          { text: 'Tags', link: '/user_guide#tags' },
          { text: 'Invitations', link: '/user_guide#invitations' },
          { text: 'Tasks', link: '/user_guide#tasks' },
          { text: 'Audit log', link: '/user_guide#audit-log' },
          { text: 'Error logs', link: '/user_guide#error-logs' },
          { text: 'Settings', link: '/user_guide#settings' },
          { text: 'My sessions', link: '/user_guide#my-sessions' },
          { text: 'Member portal', link: '/user_guide#the-member-portal' },
          { text: 'Inside Telegram', link: '/user_guide#using-synapp-inside-telegram' },
          { text: 'Quick search', link: '/user_guide#application-wide-quick-search' },
          { text: 'Working with tables', link: '/user_guide#working-with-tables-shared-features' },
        ],
      },
      {
        text: 'Use Cases & Walkthroughs',
        link: '/use_cases',
        collapsed: false,
        items: [
          { text: 'Onboarding a new chat', link: '/use_cases#_1-onboarding-a-new-chat-into-synapp' },
          { text: 'Mass-inviting a team', link: '/use_cases#_2-mass-inviting-a-new-team-to-their-chats' },
          { text: 'Broadcasting safely', link: '/use_cases#_3-broadcasting-an-announcement-to-many-chats-safely' },
          { text: 'Offboarding an employee', link: '/use_cases#_4-offboarding-a-departing-employee' },
          { text: 'Automating with rules', link: '/use_cases#_5-automating-access-with-tags-and-rules' },
          { text: 'Auditing chat membership', link: '/use_cases#_6-auditing-who-is-actually-in-your-chats' },
          { text: 'Validating from Telegram', link: '/use_cases#_7-validating-team-membership-from-inside-telegram' },
          { text: 'Manage inside Telegram', link: '/use_cases#_8-managing-a-chat-without-leaving-telegram' },
          { text: 'Member activity and alerts', link: '/use_cases#_9-finding-quiet-members-and-hearing-about-problems-first' },
          { text: 'Preparing access before bot start', link: '/use_cases#_10-preparing-chat-access-before-a-user-starts-the-bot' },
          { text: 'Use an AI assistant', link: '/use_cases#_11-running-the-console-from-an-ai-assistant' },
        ],
      },
    ],

    socialLinks: [],

    search: {
      provider: 'local',
    },

    outline: {
      level: [2, 3],
    },
  },
})
