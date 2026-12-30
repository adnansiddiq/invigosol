export const company = {
  name: 'InvigoSol',
  // Must match the business name verified in Meta Business Manager exactly.
  legalName: 'InvigoSol',
  tagline: 'Engineering Intelligence. Delivering Outcomes.',
  description:
    'InvigoSol is an AI-native technology company in Lahore, Pakistan. We build private on-premise AI brains, managed isolated-tenant AI agents, WhatsApp Business API integrations and cloud platforms, and we make BizAgent.',
  siteUrl: 'https://invigosol.com',
  email: 'hello@invigosol.com',
  privacyEmail: 'hello@invigosol.com',
  // Verified Google Business Profile & Meta Business Manager entity details (keep display string unchanged).
  phone: '+92 321 7064275',
  whatsappNumber: '923217064275',
  whatsappUrl: 'https://wa.me/923217064275',
  address: '888 Street 02 Tulip Overseas, Park View City, Lahore, 53800',
  country: 'Pakistan',
  // Structured fields for JSON-LD PostalAddress without altering the verified display string above.
  addressStructured: {
    streetAddress: '888 Street 02 Tulip Overseas, Park View City',
    addressLocality: 'Lahore',
    addressRegion: 'Punjab',
    postalCode: '53800',
    addressCountry: 'PK',
  },
  // Set your live Formspree form ID here once created (e.g. 'xyznabcd').
  // While empty, ContactForm routes enquiries cleanly via WhatsApp or Email instead of a broken endpoint.
  formspreeId: '',
  social: {
    linkedin: 'https://www.linkedin.com/company/invigosol',
    twitter: 'https://twitter.com/invigosol',
    // Add github once https://github.com/invigosol is live (previously returned 404).
    github: '',
  },
  twitterHandle: '@invigosol',
  legal: {
    updated: '2026-12-30',
  },
} as const;
