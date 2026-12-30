import { services } from './services';
import { deploymentModels } from './deploymentModels';

export interface NavChild {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavGroup {
  heading: string;
  links: NavChild[];
}

export interface NavLink {
  label: string;
  href: string;
  badge?: string;
  matchPrefixes?: string[];
  groups?: NavGroup[];
  viewAllLabel?: string;
  secondaryFooterLink?: { label: string; href: string };
}

const aiAgentLinks: NavChild[] = [
  ...deploymentModels.map((m) => ({
    label: m.navLabel,
    href: m.ctaHref,
    description: m.shortSummary,
    badge: m.plainTitle,
  })),
  {
    label: 'Warehouse & Distribution AI',
    href: '/solutions/warehouse-distribution-ai/',
    description: 'Inventory lookups, invoice & GRN OCR, ERP workflows, and daily owner briefings.',
    badge: 'Industry blueprint',
  },
];

const aiServiceLinks: NavChild[] = services
  .filter((s) => s.group === 'ai')
  .map((s) => ({
    label: s.shortTitle,
    href: `/services/${s.slug}/`,
    description: s.description,
  }));

const platformServiceLinks: NavChild[] = services
  .filter((s) => s.group === 'platform')
  .map((s) => ({
    label: s.shortTitle,
    href: `/services/${s.slug}/`,
    description: s.description,
  }));

const allServiceLinks: NavChild[] = [...aiServiceLinks, ...platformServiceLinks];

export const mainNav: NavLink[] = [
  {
    label: 'AI Agents',
    href: '/solutions/',
    matchPrefixes: ['/solutions/', '/guides/'],
    groups: [
      {
        heading: "Choose how it's deployed",
        links: aiAgentLinks,
      },
    ],
    viewAllLabel: 'All AI agent models',
    secondaryFooterLink: {
      label: 'Compare all 3 models (Guide)',
      href: '/guides/on-premise-vs-managed-vs-cloud-ai/',
    },
  },
  {
    label: 'Services',
    href: '/services/',
    matchPrefixes: ['/services/'],
    groups: [
      {
        heading: 'What we engineer — Core AI',
        links: aiServiceLinks,
      },
      {
        heading: 'Supporting platform foundation',
        links: platformServiceLinks,
      },
    ],
    viewAllLabel: 'View all 8 services',
  },
  {
    label: 'BizAgent',
    href: '/products/bizagent/',
    badge: 'SaaS',
    matchPrefixes: ['/products/'],
  },
  { label: 'About', href: '/about/', matchPrefixes: ['/about/'] },
  { label: 'Contact', href: '/contact/', matchPrefixes: ['/contact/'] },
];

export const footerLinks = {
  aiAgents: [
    ...aiAgentLinks,
    {
      label: 'On-Premise vs Managed vs Cloud',
      href: '/guides/on-premise-vs-managed-vs-cloud-ai/',
    },
  ],
  services: allServiceLinks,
  company: [
    { label: 'All AI agent models', href: '/solutions/' },
    { label: 'All products', href: '/products/' },
    { label: 'About InvigoSol', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms of Service', href: '/terms/' },
    { label: 'Refund & Cancellation Policy', href: '/refund-policy/' },
    { label: 'Complaint Handling', href: '/complaints/' },
    { label: 'Data Deletion', href: '/data-deletion/' },
  ],
};
