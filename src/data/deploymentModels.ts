export interface DeploymentModel {
  id: 'on-premise' | 'managed' | 'saas';
  badge: string;
  navLabel: string;
  plainTitle: string;
  technicalTitle: string;
  icon: string;
  shortSummary: string;
  summary: string;
  bestFor: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  contactHref: string;
  featured?: boolean;
}

export const deploymentModels: DeploymentModel[] = [
  {
    id: 'on-premise',
    badge: 'Model 1 · Private On-Premise',
    navLabel: 'Private / On-Premise AI',
    plainTitle: 'Runs in your office',
    technicalTitle: 'Private & On-Premise AI Brain Setup',
    icon: 'Server',
    shortSummary: 'Model 1 · Runs in your office or warehouse. Local open-weight LLMs & private RAG.',
    summary:
      'Your own organizational AI brain and custom agents installed on your office or warehouse server, or private VPC. AI processing stays on your premises, with external channels like WhatsApp or email added only if you choose.',
    bestFor: 'Warehouses, distributors, factories, clinics, and firms that keep sensitive business data off public cloud AI.',
    bullets: [
      'Open-weight models (vLLM, Ollama, MLX) on your own server or workstation',
      'Private knowledge base over PDFs, Excel sheets, ERP, and SQL databases',
      'Hardware sizing advisory & full installation (you procure and own the hardware)',
      'Role-based permissions, audit logs, and human approval gates',
    ],
    ctaLabel: 'Explore on-premise AI',
    ctaHref: '/solutions/private-ai-on-premise/',
    contactHref: '/contact/?interest=on-premise',
  },
  {
    id: 'managed',
    badge: 'Model 2 · Managed & Hybrid BYOK',
    navLabel: 'Managed AI Agents (Hybrid)',
    plainTitle: 'We run it for you',
    technicalTitle: 'Managed Isolated-Tenant AI Agents',
    icon: 'CloudCog',
    shortSummary: 'Model 2 · Dedicated isolated tenant operated by InvigoSol with BYOK API keys.',
    summary:
      'A dedicated, single-tenant AI agent stack provisioned, secured, updated, and monitored by InvigoSol — your own portal, agent runtime, and isolated database with zero shared data and zero server headaches.',
    bestFor: 'Growing SMEs and regional businesses that want private isolation and custom agent jobs without hiring DevOps engineers.',
    bullets: [
      'Dedicated containerised portal, agent engine, and isolated vector database',
      'Bring Your Own Key (BYOK) via official API keys, or managed inference',
      'Custom jobs & MCP connectors for ERP, spreadsheets, email, and WhatsApp',
      'Scoped deployment with backups, monitoring, and full data export ownership',
    ],
    ctaLabel: 'Explore managed agents',
    ctaHref: '/solutions/managed-ai-agents/',
    contactHref: '/contact/?interest=managed',
    featured: true,
  },
  {
    id: 'saas',
    badge: 'Model 3 · Ready-to-Start SaaS',
    navLabel: 'BizAgent (WhatsApp + Email)',
    plainTitle: 'Ready-made WhatsApp assistant',
    technicalTitle: 'BizAgent (WhatsApp + Email AI)',
    icon: 'MessageCircle',
    shortSummary: 'Model 3 · Ready-made WhatsApp assistant & shared Email inbox in English & Urdu.',
    summary:
      'Start immediately with our own official Meta WhatsApp Business Cloud API and shared email inbox platform — built for business owners who want customer support automation and owner briefings today.',
    bestFor: 'Online shops, clinics, agencies, and service teams wanting a fast start on WhatsApp and email in English, Urdu, and Roman Urdu.',
    bullets: [
      'Official Meta Cloud API with Coexistence (keep your existing phone app)',
      'Unified WhatsApp + Business Email shared team inbox and Contacts CRM',
      '24/7 grounded AI Support Agent & owner-only Chief of Staff briefings',
      'Approval-first drafts and privacy controls built in from day one',
    ],
    ctaLabel: 'Discover BizAgent',
    ctaHref: '/products/bizagent/',
    contactHref: '/contact/?interest=bizagent',
  },
];
