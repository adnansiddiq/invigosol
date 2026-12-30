// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Per-page real content last-modified dates (ISO YYYY-MM-DD).
 * Update a page's date only when its actual content changes so Google/Bing receive honest lastmod signals.
 * @type {Record<string, string>}
 */
const pageLastmod = {
  'https://invigosol.com/': '2026-12-30',
  'https://invigosol.com/about/': '2026-12-30',
  'https://invigosol.com/contact/': '2026-12-30',
  'https://invigosol.com/services/': '2026-12-30',
  'https://invigosol.com/services/agent-development/': '2026-12-30',
  'https://invigosol.com/services/ai-driven-development/': '2026-12-30',
  'https://invigosol.com/services/ai-automation/': '2026-10-14',
  'https://invigosol.com/services/whatsapp-business-integration/': '2026-10-14',
  'https://invigosol.com/services/product-management/': '2026-10-14',
  'https://invigosol.com/services/devops-management/': '2026-10-14',
  'https://invigosol.com/services/architecture-design/': '2026-10-14',
  'https://invigosol.com/services/it-services/': '2026-10-14',
  'https://invigosol.com/solutions/': '2026-12-30',
  'https://invigosol.com/solutions/private-ai-on-premise/': '2026-12-30',
  'https://invigosol.com/solutions/managed-ai-agents/': '2026-12-30',
  'https://invigosol.com/solutions/warehouse-distribution-ai/': '2026-12-30',
  'https://invigosol.com/guides/on-premise-vs-managed-vs-cloud-ai/': '2026-12-30',
  'https://invigosol.com/products/': '2026-12-17',
  'https://invigosol.com/products/bizagent/': '2026-12-17',
  'https://invigosol.com/privacy/': '2026-12-30',
  'https://invigosol.com/terms/': '2026-12-26',
  'https://invigosol.com/refund-policy/': '2026-12-26',
  'https://invigosol.com/complaints/': '2026-12-26',
  'https://invigosol.com/data-deletion/': '2026-12-26',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://invigosol.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const lastmod = pageLastmod[item.url];
        if (lastmod) {
          item.lastmod = lastmod;
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
