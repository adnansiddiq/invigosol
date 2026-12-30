// Facts for BizAgent come from the BizAgent website (bizagent-web: src/lib/site.ts).
// Keep prices and plan limits in sync with bizagent.pk/pricing when they change there.

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
  url: string;
  appUrl?: string;
  logo: string;
  logoDark?: string;
  audience: string;
  languages: string[];
  highlights: { title: string; description: string }[];
  steps: { title: string; description: string }[];
  plans: { name: string; badge: string; headline: string; summary: string; featured?: boolean }[];
  pricingNote: string;
  faqs: { question: string; answer: string }[];
  legal: { privacy: string; terms: string; dataDeletion: string };
  meta: { title: string; description: string };
}

export const products: Product[] = [
  {
    slug: 'bizagent',
    name: 'BizAgent',
    tagline: 'Free Core WhatsApp Business API Software. Pay Only for AI.',
    description:
      'Official Meta WhatsApp Business Cloud API & AI business assistant built in Pakistan. Keep your mobile app with Meta Coexistence, run a free shared WhatsApp + Email team inbox with 0% Meta API markup, and add English, Urdu & Roman Urdu AI only when you need it.',
    longDescription:
      'BizAgent decouples everyday WhatsApp Business and email software from AI usage. Connect your existing +92 WhatsApp Business number through Meta Coexistence (keeping your mobile app and chat history), manage customer chats and company emails in one free shared team inbox with 1-click Hide from staff privacy controls, and add an optional 24/7 AI Support Agent (trained on your website, PDFs, and price lists) alongside an owner-only AI Chief of Staff delivering morning briefings, unanswered-customer alerts, and approval-first drafting.',
    category: 'BusinessApplication',
    url: 'https://bizagent.pk',
    appUrl: 'https://app.bizagent.pk',
    logo: '/images/products/bizagent-logo.svg',
    logoDark: '/images/products/bizagent-logo-dark.svg',
    audience:
      'Owners of online shops, clinics and labs, real estate and travel agencies, service firms and distributors in Pakistan and the Gulf.',
    languages: ['Urdu', 'Roman Urdu', 'English', 'Arabic'],
    highlights: [
      {
        title: 'Official Meta Cloud API + Coexistence (0% Markup)',
        description: 'Connect your existing +92 WhatsApp Business number via Meta Embedded Signup without losing your phone app or chat history, with zero BizAgent markup on Meta rates.',
      },
      {
        title: 'Free Unified WhatsApp + Email Team Inbox',
        description: 'Shared team inbox, Contacts CRM, WhatsApp Templates, team roles, and iOS/Android mobile apps stay free — even if you pause AI.',
      },
      {
        title: '24/7 Grounded AI Support Agent',
        description: 'Trained strictly on your website, PDFs, Excel sheets, and price lists in English, Urdu, and Roman Urdu — never guesses, hands complaints straight to your team.',
      },
      {
        title: 'Owner-Only AI Chief of Staff',
        description: 'Private briefings, unanswered-customer alerts, safe email noise triage with 1-tap Undo & Lock, and approval-first drafting right inside WhatsApp.',
      },
      {
        title: 'Hide Private Chats & Skip AI Controls',
        description: 'Keep family, bank alerts, payroll, and VIP threads hidden from staff in one click, and skip AI on chosen numbers or domains so zero credits are wasted.',
      },
      {
        title: 'Approval-First Guardrails',
        description: 'Every customer-facing Chief of Staff draft waits for your explicit OK, and an Emergency Kill-Switch pauses automated support replies in one tap.',
      },
    ],
    steps: [
      { title: 'Join free', description: 'Create your free BizAgent workspace at app.bizagent.pk with no credit card required.' },
      { title: 'Connect Meta API', description: 'Link your existing WhatsApp Business number via official Meta Coexistence and connect company email.' },
      { title: 'Train your Brain', description: 'Scan your website or upload price lists, PDFs, and FAQs in seconds and test safely in Sandbox Explorer.' },
      { title: 'Go live safely', description: 'Let your team run the free shared inbox while optional AI handles support and owner briefings.' },
    ],
    plans: [
      {
        name: 'Layer 1 · Core Software',
        badge: 'Free · Never Locks',
        headline: 'Core Software Free',
        summary: 'Official Meta Cloud API + Coexistence, Unified WhatsApp & Business Email team inbox, CRM, Templates, Team Roles, Hide from staff, Skip AI, and mobile apps.',
      },
      {
        name: 'Layer 2 · Meta API Billing',
        badge: '0% BizAgent Markup',
        headline: 'Direct Meta +92 Rates',
        summary: 'Incoming messages and 24-hour service window replies follow Meta’s official policy. Outbound templates are billed directly by Meta with zero BizAgent markup.',
        featured: true,
      },
      {
        name: 'Layer 3 · On-Demand AI',
        badge: 'Optional Upgrades',
        headline: 'Pay Only for AI',
        summary: 'Use AI credits strictly when your AI Support Agent or Chief of Staff works for you. Pause AI anytime without losing your free inbox or CRM.',
      },
    ],
    pricingNote: 'Core WhatsApp + Email software stays free with 0% Meta API markup. Manage optional AI upgrades in PKR inside app.bizagent.pk.',
    faqs: [
      {
        question: 'Will BizAgent reply to my customers automatically?',
        answer:
          'You stay in control. Your optional 24/7 AI Support Agent handles customer queries strictly from your uploaded website, PDFs, and price lists only when enabled — with a 1-tap Emergency Kill-Switch and Skip AI controls for chosen numbers. Your owner-only AI Chief of Staff always drafts replies for your explicit approval before sending.',
      },
      {
        question: 'Is BizAgent spying on my staff?',
        answer:
          'No. It reports on the team as a whole: unanswered queries, reply times, open complaints and leads at risk. It does not score individual staff.',
      },
      {
        question: 'Who makes BizAgent?',
        answer:
          'BizAgent is designed, built and operated by InvigoSol. InvigoSol is the company responsible for the service and for the data it processes.',
      },
    ],
    legal: {
      privacy: 'https://bizagent.pk/privacy/',
      terms: 'https://bizagent.pk/terms/',
      dataDeletion: 'https://bizagent.pk/data-deletion/',
    },
    meta: {
      title: 'BizAgent: WhatsApp Business API & AI Assistant | InvigoSol',
      description:
        'Official Meta WhatsApp Business Cloud API & Email team inbox with Coexistence, 0% markup, and English, Urdu & Roman Urdu AI agents — built by InvigoSol.',
    },
  },
];
