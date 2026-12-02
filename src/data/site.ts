/**
 * Builds the two objects the shared @sneat/astro chrome consumes: a
 * locale-independent SiteMeta (identity, SEO, analytics) and a SiteChrome
 * (header + footer content). Single-locale, so these are plain builders.
 */
import type { SiteMeta, SiteChrome } from '@sneat/astro/config';
import { SITE } from '../config';
import { productBySlug } from './products';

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

export function catalogForPath(pathname: string): Catalog | undefined {
  const [, segment] = pathname.split('/');
  if (segment === 'tools' || segment === 'libraries') return segment;
  const section = productBySlug(segment)?.section;
  if (section === 'tools' || section === 'libraries') return section;
}

export const toolsNavigation = [
  { href: '/workbench/', label: 'Workbench CLI' },
  { href: '/tools/', label: 'Other tools' },
  { href: '/cockpit/', label: 'Cockpit UI' },
] as const;

export function getChrome(pathname: string, catalog: Catalog | undefined): SiteChrome {
  return {
    brand: SITE.brand,
    tld: SITE.tld,
    nav: [
      { href: '/tools/', label: 'Tools' },
      { href: '/libraries/', label: 'Libraries' },
    ].map(link => ({
      ...link,
      ariaCurrent: pathname === link.href ? 'page' : catalog && link.href === `/${catalog}/` ? 'location' : undefined,
    })),
    footer: {
      tagline: 'Open-source tools, forged shipping an entire ecosystem.',
      groups: [
        {
          title: 'Platform',
          links: [
            { href: '/workbench/', label: 'Workbench' },
            { href: '/cockpit/', label: 'Cockpit' },
            { href: '/tools/', label: 'Tools' },
            { href: '/libraries/', label: 'Libraries' },
            { href: '/specs/', label: 'Specs' },
            { href: '/problems/', label: 'Problems' },
            { href: '/open-source/', label: 'Open Source' },
            { href: '/about/tech-stack/', label: 'Tech stack' },
          ],
        },
        {
          title: 'Projects',
          links: [
            { href: '/specscore/', label: 'SpecScore' },
            { href: '/codegrapher/', label: 'CodeGrapher' },
            { href: '/ingitdb/', label: 'inGitDB' },
            { href: '/meaninggraph/', label: 'MeaningGraph' },
            { href: '/modelspec/', label: 'ModelSpec format' },
            { href: '/dalgo/', label: 'DALgo' },
          ],
        },
        {
          title: 'Ecosystem',
          links: [
            { href: SITE.githubOrg, label: 'GitHub', external: true },
            { href: 'https://sneat.co', label: 'Sneat Co.', external: true },
            { href: 'https://sneat.app', label: 'Sneat.app', external: true },
          ],
        },
      ],
      owner: 'Sneat Co.',
      ecosystemLabel: 'Part of the Sneat ecosystem',
    },
    a11y: {
      skipToContent: 'Skip to content',
      brandHome: 'Sneat.dev — home',
      primaryNav: 'Primary navigation',
    },
  };
}
