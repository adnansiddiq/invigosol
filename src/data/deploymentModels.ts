export interface DeploymentModel {
  id: 'on-premise' | 'managed' | 'saas';
  modelNumber: string;
  modeTag: string;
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
    modelNumber: 'MODEL 01',
    modeTag: 'ON-PREMISE',
    badge: 'Model 1 · Private On-Premise',
    navLabel: 'Private / On-Premise AI',
    plainTitle: 'Runs in your office',
    technicalTitle: 'Private Organizational AI Brain',
    icon: 'Server',
    shortSummary: 'Model 1 · Runs in your office or warehouse. Local open-weight LLMs & private RAG.',
    summary:
      'Deployed on your office or warehouse GPU server or private VPC. AI processing, ledgers, stock sheets, and pricing stay inside your premises.',
    bestFor: 'Owners & warehouses refusing public cloud AI uploads',
    bullets: [
      'Local open-weight LLMs (vLLM, Ollama, MLX)',
      'Private RAG over PDFs, Excel, SOPs, ERP & SQL',
      'MCP tool connectors + role-based access (RBAC)',
      'Immutable audit logs & human approval gates',
      'Hardware sizing advisory — you own the server',
    ],
    ctaLabel: 'Explore on-premise AI',
    ctaHref: '/solutions/private-ai-on-premise/',
    contactHref: '/contact/?interest=on-premise',
  },
  {
    id: 'managed',
    modelNumber: 'MODEL 02',
    modeTag: 'MANAGED',
    badge: 'Model 2 · Managed & Hybrid BYOK',
    navLabel: 'Managed AI Agents (Hybrid)',
    plainTitle: 'We run it for you',
    technicalTitle: 'Managed Isolated-Tenant Agents',
    icon: 'CloudCog',
    shortSummary: 'Model 2 · Dedicated isolated tenant operated by InvigoSol with BYOK API keys.',
    summary:
      'InvigoSol provisions, secures, updates, backs up, and monitors a dedicated single-tenant stack exclusively for your organization — zero shared data.',
    bestFor: 'Growing SMEs & mid-market teams without DevOps staff',
    bullets: [
      'Dedicated containerised portal & agent runtime',
      'Isolated database + full data export portability',
      'BYOK (OpenAI, Anthropic, Gemini API keys) with caps',
      'Custom scheduled jobs & MCP ERP connectors',
      'Zero server or DevOps maintenance burden',
    ],
    ctaLabel: 'Explore managed agents',
    ctaHref: '/solutions/managed-ai-agents/',
    contactHref: '/contact/?interest=managed',
    featured: true,
  },
  {
    id: 'saas',
    modelNumber: 'MODEL 03 · FLAGSHIP',
    modeTag: 'SAAS',
    badge: 'Model 3 · Ready-to-Start SaaS',
    navLabel: 'BizAgent (WhatsApp + Email)',
    plainTitle: 'Ready-made WhatsApp assistant',
    technicalTitle: 'BizAgent — WhatsApp AI Platform',
    icon: 'MessageCircle',
    shortSummary: 'Model 3 · Ready-made WhatsApp assistant & shared Email inbox in English & Urdu.',
    summary:
      'Official Meta WhatsApp Business Cloud API & AI assistant built in Pakistan. Keep your existing WhatsApp Business mobile app via Meta Coexistence.',
    bestFor: 'SMEs wanting fast WhatsApp & email automation today',
    bullets: [
      'Unified WhatsApp + Business Email team inbox',
      'Contacts CRM + 0% markup on Meta API rates',
      'Grounded AI Support in English, Urdu & Roman Urdu',
      '1-tap Emergency Kill-Switch & Hide-from-Staff controls',
      'Owner-only AI Chief of Staff morning briefings',
    ],
    ctaLabel: 'Discover BizAgent',
    ctaHref: '/products/bizagent/',
    contactHref: '/contact/?interest=bizagent',
  },
];
