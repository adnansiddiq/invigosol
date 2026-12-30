import { services } from './services';
import { products } from './products';

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
  children?: NavLink[];
}

export const solutionLinks: NavLink[] = [
  {
    label: 'Private / On-Premise AI',
    href: '/solutions/private-ai-on-premise/',
    description: 'Runs in your office or warehouse. AI processing stays on your premises.',
  },
  {
    label: 'Managed AI Agents',
    href: '/solutions/managed-ai-agents/',
    description: 'Dedicated single-tenant agent setup hosted and operated by InvigoSol.',
  },
  {
    label: 'Warehouse & Distribution AI',
    href: '/solutions/warehouse-distribution-ai/',
    description: 'Inventory queries, invoice & GRN OCR, ERP workflows, and daily owner briefings.',
  },
  {
    label: 'On-Premise vs Managed vs Cloud',
    href: '/guides/on-premise-vs-managed-vs-cloud-ai/',
    description: 'Decision guide comparing privacy, hardware, BYOK, and total cost.',
  },
];

const serviceLinks: NavLink[] = services.map((s) => ({
  label: s.shortTitle,
  href: `/services/${s.slug}/`,
  description: s.description,
}));

const productLinks: NavLink[] = products.map((p) => ({
  label: p.name,
  href: `/products/${p.slug}/`,
  description: p.tagline,
}));

export const mainNav: NavLink[] = [
  { label: 'Solutions', href: '/solutions/', children: solutionLinks },
  { label: 'Services', href: '/services/', children: serviceLinks },
  { label: 'Products', href: '/products/', children: productLinks },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerLinks = {
  solutions: [
    ...solutionLinks,
    { label: 'All deployment models', href: '/solutions/' },
  ],
  services: serviceLinks,
  products: [...productLinks, { label: 'All products', href: '/products/' }],
  company: [
    { label: 'About', href: '/about/' },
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
