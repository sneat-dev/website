/**
 * Canonical site constants for sneat.dev.
 *
 * Positioning is defined in backstage
 * (marketing/sneat-dev-platform-vision.md + ADR 0020). Keep the canonical
 * marketing lines here in step with that brief — don't drift the copy.
 */
export const SITE = {
  name: 'Sneat.dev',
  /** Header wordmark: brand + coloured TLD. */
  brand: 'Sneat',
  tld: '.dev',
  domain: 'sneat.dev',
  url: 'https://sneat.dev',

  headline: 'Everything in its place.',
  /** The one-line intellectual spine that follows the hero. */
  shift: 'AI made writing code cheap. It made context the bottleneck.',

  description:
    'Automate Git workflows with Sneat Workbench and follow machines, worktrees and AI coding agents in Sneat Cockpit. Explore the Sneat developer toolkit.',

  githubOrg: 'https://github.com/sneat-dev',
  companyUrl: 'https://sneat.co',
  /**
   * GA4 measurement id, or null for no analytics. This is the sneat.dev GA4
   * property (554119770); canonical map: sneat-ops/data/ga-properties.json.
   * Loaded by @sneat/astro's GoogleAnalytics: Consent Mode v2, denied by default
   * and granted only outside the EEA/UK; no personal data, no user id.
   */
  gaId: 'G-H9F2FDYBHV' as string | null,
} as const;
