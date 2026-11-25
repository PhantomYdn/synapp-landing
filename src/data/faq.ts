export interface FaqItem {
  question: string
  answer: string
}

export const homepageFaqs: FaqItem[] = [
  {
    question: 'What is SynApp and who is it for?',
    answer: 'SynApp is a Telegram management platform built for businesses, community operators, and teams that manage large numbers of users and chats. If you\'re spending hours on manual moderation, access control, or trying to maintain consistency across multiple Telegram groups — SynApp is designed for you.',
  },
  {
    question: 'How does SynApp connect to Telegram?',
    answer: 'SynApp connects via the Telegram Bot API. Setup time depends on your deployment and identity integrations. Add your bot to the chats you manage; users are discovered through supported Telegram updates, provisioning and manual entry.',
  },
  {
    question: 'Does SynApp replace Telegram?',
    answer: 'No. SynApp is a control layer that sits above Telegram. Your users and chats remain on Telegram — SynApp just gives you dramatically better tools to manage them.',
  },
  {
    question: 'Is SynApp safe and compliant?',
    answer: 'SynApp provides administrator access controls, scoped integration tokens and an audit log. Discuss your deployment, retention and compliance requirements with our team; these features alone do not establish regulatory certification.',
  },
  {
    question: 'Can I connect an AI assistant?',
    answer: 'Yes. Use the built-in MCP server with a client that supports bearer tokens. Create an expiring token with the permissions it needs. Settings and security management remain in the browser; OAuth-only connectors are not supported.',
  },
  {
    question: 'What if I manage chats with thousands of users?',
    answer: 'That\'s exactly the use case SynApp is built for. Bulk operations, automation rules, and tag-based filtering are designed specifically for high-volume Telegram environments.',
  },
  {
    question: 'Can I try SynApp before buying?',
    answer: 'Yes. Start with a personalized demo, then a 30-day paid pilot from $500. Contact our team to agree the pilot scope.',
  },
]
