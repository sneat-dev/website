# sneat.dev — the Sneat Developer Platform website

The public front door of the **Sneat Developer Platform**: the open-source
toolkit — specifications, developer tools, data layers, libraries, Sneat Workbench and Sneat Cockpit — forged shipping an entire product ecosystem.

Positioning, IA and the decision record live in backstage:
- `marketing/sneat-dev-platform-vision.md` (the founder brief / prompt)
- `docs/decisions/0020-sneat-dev-developer-platform.md` (ADR)

## Stack

- [Astro](https://astro.build) static site (English-first, i18n-ready).
- Shared chrome + theming via **[`@sneat/astro`](https://github.com/sneat-co/sneat-astro)**
  (`BaseLayout`, `Header`, `Footer`, `SeoHead`, the `--color-*` token contract).
  This site maps its own developer-forward palette onto that contract in
  `src/styles/tokens.css`.
- Deployed to **Cloudflare** (static-assets Worker) on `sneat.dev`.

## Structure

```
src/
  config.ts            Canonical site constants + marketing lines
  i18n/config.ts       Locale set (English-only for now) via @sneat/astro
  data/
    site.ts            SiteMeta + SiteChrome for the shared chrome
    products.ts        The "context stack" — layers + product catalogue
    problems.ts        The problems the platform kills
    principles.ts      Engineering principles
  styles/              tokens.css (brand) + global.css (base + utilities)
  layouts/BaseLayout.astro   Thin wrapper over @sneat/astro's BaseLayout
  components/          Homepage + shared sections
  pages/               Home, /tools, /libraries, /specs, /open-source, /problems,
                       the dedicated /cockpit/ pages and generated catalogue pages
```

## Develop

```sh
pnpm install
pnpm dev        # local dev server
pnpm build      # astro check && astro build → ./dist
pnpm preview    # preview the build
pnpm deploy     # build + wrangler deploy (Cloudflare)
```

## Adding a product

Set the section and layer in `src/data/products.ts`. Tools and libraries have separate directories at `/tools/` and `/libraries/`; individual guide URLs stay stable. The homepage features selected workflows.

Photography credits and licenses: see `PHOTO_CREDITS.md`.


## Product routes

The shared-header patch makes the CTA optional and exposes the current navigation section to assistive technology.

This site builds `/`, the directories and `/cockpit/{,ai-agents/,machines/,docs/}`.
Workbench marketing and its sitemap are served by `sneat-dev/workbench-web` at
`/workbench/`. The apex robots file advertises both sitemap indexes. The signed-in
Cockpit app is hosted separately at `cockpit.sneat.dev`; the local app runs through
`wb cockpit`. The app and marketing pages use ordinary links across origins.
