// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { PRODUCTS, COMPATIBILITY_PRODUCTS, productPath } from './src/data/products.ts';

// Workbench is built and indexed by its own Worker at /workbench/.
const SITE_URL = 'https://sneat.dev';

// Generated docs links with an upstream home are marked noindex in [product]/docs.
const upstreamDocs = new Set(
  [...PRODUCTS, ...COMPATIBILITY_PRODUCTS]
    .filter(product => (product.docs || product.home) && !['cockpit', 'wb'].includes(product.slug))
    .map(product => productPath(product) + 'docs/'),
);

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: url => !upstreamDocs.has(new URL(url).pathname) })],
});
