/**
 * Builds the two objects the shared @sneat/astro chrome consumes: a
 * locale-independent SiteMeta (identity, SEO, analytics) and a SiteChrome
 * (header + footer content). Single-locale, so these are plain builders.
 */
import type { SiteMeta, SiteChrome } from '@sneat/astro/config';
import { SITE } from '../config';
import { productBySlug, type CatalogSection } from './products';

export function getSite(): SiteMeta {
  return {
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    companyUrl: SITE.companyUrl,
    gaMeasurementId: SITE.gaId,
    favicon: '/favicon.svg',
    themeColor: '#5b53f0',
    ogImageDefault: '/og/default.png',
  };
}

export type Catalog = 'tools' | 'libraries';

export function catalogForPath(pathname: string): CatalogSection | undefined {
  const [, segment] = pathname.split('/');
  if (segment === 'specs' || segment === 'tools' || segment === 'libraries') return segment;
  return productBySlug(segment)?.section;
}

export const toolsNavigation = [
  { href: '/workbench/', label: 'Workbench CLI' },
  { href: '/tools/', label: 'Other tools' },
  { href: '/cockpit/', label: 'Cockpit UI' },
] as const;

export function getChrome(pathname: string, catalog: CatalogSection | undefined): SiteChrome {
  return {
    brand: SITE.brand,
    tld: SITE.tld,
    nav: [
      { href: '/specs/', label: 'Specs' },
      { href: '/tools/', label: 'Tools' },
      { href: '/libraries/', label: 'Libraries' },
    ].map(link => ({
      ...link,
      ariaCurrent: pathname === link.href ? 'page' : catalog && link.href === `/${catalog}/` ? 'location' : undefined,
    })),
    footer: {
      tagline: 'Developer tools and the open-source code behind them.',
      groups: [
        {
          title: 'Tools',
          links: [
            { href: '/workbench/', label: 'Workbench CLI' },
            { href: '/cockpit/', label: 'Cockpit UI' },
            { href: '/datatug/', label: 'DataTug' },
            { href: '/tools/', label: 'All tools' },
          ],
        },
        {
          title: 'Libraries',
          links: [
            { href: '/dalgo/', label: 'DALgo' },
            { href: '/bots-go-framework/', label: 'bots-go-framework' },
            { href: '/libraries/', label: 'All libraries' },
          ],
        },
        {
          title: 'Resources',
          links: [
            { href: '/specs/', label: 'Specifications' },
            { href: '/working-together/', label: 'Working together' },
            { href: '/problems/', label: 'Development problems' },
            { href: '/open-source/', label: 'Open source' },
            { href: '/starlark/', label: 'Starlark' },
            { href: '/about/tech-stack/', label: 'Tech stack' },
            { href: SITE.githubOrg, label: 'GitHub', external: true },
          ],
        },
      ],
      owner: 'Sneat Co.',
      ecosystemLabel: 'Part of the Sneat Co. ecosystem',
    },
    a11y: {
      skipToContent: 'Skip to content',
      brandHome: 'Sneat.dev — home',
      primaryNav: 'Primary navigation',
    },
  };
}
