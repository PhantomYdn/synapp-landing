export interface PricingPlan {
  id: string
  name: string
  price: string | null
  priceNote: string
  description: string
  badge?: string
  badgeVariant?: 'blue' | 'pink'
  highlighted: boolean
  ctaLabel: string
  ctaLink: string
  features: string[]
}

export const enterpriseOffer = {
  price: 'From $1,500 / month',
  pilot: '30-day paid pilot, from $500',
  deployment: 'Hosted by us, or on your own servers',
}

export const includedFeatures = [
  'Chat management and bulk actions',
  'User and access management with one-click offboarding',
  'Automation rules',
  'Broadcasts',
  'Invitations dashboard',
  'Data sync tasks',
  '/validate command',
  'SAML single sign-on',
  'SCIM provisioning',
  'Error logs',
  'Administrator and member access roles',
  'Public API',
  'MCP server for AI assistants',
]

export const roadmapFeatures = [
  'CRM integration (HubSpot / Salesforce)',
  'Analytics',
  'AI insights',
  'Webhooks',
]

// Shared with the homepage until its dedicated teaser is updated in #382.
export const pricingPlans: PricingPlan[] = [{
  id: 'enterprise', name: 'Enterprise', price: enterpriseOffer.price,
  priceNote: enterpriseOffer.pilot, description: enterpriseOffer.deployment,
  highlighted: true, ctaLabel: 'Book a demo', ctaLink: '/contact/', features: includedFeatures,
}]
