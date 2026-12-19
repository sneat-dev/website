/**
 * The Sneat.dev product catalogue, organised by the "context stack" — six
 * layers named for the question each answers (ADR 0020 §4). This module is the
 * single source of truth for the Tools, Libraries and Specs sections and
 * every per-product page. Facts are drawn from each product's own README
 * (2026-07-18); keep them honest and in step with the source repos.
 */

export type LayerId = 'specify' | 'understand' | 'store' | 'build' | 'verify' | 'workbench';

export type CatalogSection = 'tools' | 'libraries' | 'specs';

export const SECTION_LABEL: Record<CatalogSection, string> = {
  tools: 'Tools',
  libraries: 'Libraries',
  specs: 'Specifications',
};

export type Status = 'released' | 'stable' | 'beta' | 'spec' | 'coming-soon';

export interface Layer {
  id: LayerId;
  name: string;
  /** The question this layer answers — the label on the stack diagram. */
  question: string;
  /** One line of editorial context for the layer. */
  blurb: string;
}

export interface Product {
  /** Stable product key and short label, e.g. "wb" for Sneat Workbench. */
  slug: string;
  /** Human-readable top-level route when it differs from the product key. */
  route?: string;
  name: string;
  section: CatalogSection;
  layer: LayerId;
  status: Status;
  /** Short, punchy positioning line. */
  tagline: string;
  /** One to two sentences. Honest, specific. */
  blurb: string;
  /** Problem ids (see problems.ts) this product most directly kills. */
  kills: string[];
  /** Canonical own-brand site, if the product has one. sneat.dev links out. */
  home?: string;
  /** GitHub URL. */
  repo?: string;
  /** Canonical docs URL (usually the product's own site). */
  docs?: string;
  /** Primary implementation language / form, for the meta line. */
  kind?: string;
  /** Standalone brand kept distinct on the platform (SpecsCore). */
  standalone?: boolean;
}

export const LAYERS: Layer[] = [
  {
    id: 'specify',
    name: 'Specify',
    question: 'What are we building — and why?',
    blurb:
      'Turn intent, requirements and data models into structured context that a human and an agent read the same way — instead of prose that rots.',
  },
  {
    id: 'understand',
    name: 'Understand',
    question: 'What actually is this system?',
    blurb:
      'Make a large, unfamiliar codebase — and the data inside it — queryable, so context is something you retrieve, not something you reconstruct.',
  },
  {
    id: 'store',
    name: 'Store',
    question: 'Where does context live — and who owns it?',
    blurb:
      'Keep the knowledge git-native and user-owned: versioned, diff-able, auditable, and never locked inside someone else’s database.',
  },
  {
    id: 'build',
    name: 'Build',
    question: 'How do we reuse it everywhere?',
    blurb:
      'Define a model or a behaviour once and project it across languages, storage engines and platforms — so context compounds instead of forking.',
  },
  {
    id: 'verify',
    name: 'Verify',
    question: 'Does the software do what it promises?',
    blurb:
      'Turn specifications and platform contracts into executable proof — run real checks, emulate external systems locally, and inspect what actually happened.',
  },
  {
    id: 'workbench',
    name: 'Development workflows',
    question: 'Where is the work happening?',
    blurb:
      'Automate repeatable tasks across repositories with Workbench and follow machines, worktrees and agents in Cockpit.',
  },
];

export const layerById = (id: LayerId): Layer =>
  LAYERS.find((l) => l.id === id) as Layer;

export const PRODUCTS: Product[] = [
  // ── Specify ──────────────────────────────────────────────────────────────
  {
    slug: 'specscore',
    section: 'specs',
    name: 'SpecsCore',
    layer: 'specify',
    status: 'stable',
    standalone: true,
    tagline: 'Specifications that don’t rot.',
    blurb:
      'The open spec format and methodology at the core of the platform. Write requirements as SpecsCore.md artifacts — lintable, traceable, acceptance-criteria-first context that humans and agents both trust.',
    kills: ['doc-rot', 'ai-context', 'chaos'],
    home: 'https://specscore.org',
    docs: 'https://specscore.org',
    kind: 'Spec format + methodology',
  },
  {
    slug: 'meaninggraph',
    section: 'tools',
    name: 'MeaningGraph',
    layer: 'specify',
    status: 'beta',
    tagline: 'Shared models. Shared meaning.',
    blurb:
      'An open registry for logical data models and semantic definitions: domain concepts, entities and vocabularies. Models can stand alone or optionally link to shared meanings; ModelSpec is a technical format for model definitions.',
    kills: ['fragmentation', 'own-data'],
    home: 'https://meaninggraph.io',
    docs: 'https://meaninggraph.io',
    kind: 'Open model and meaning registry',
  },
  {
    slug: 'graphspec',
    section: 'specs',
    name: 'GraphSpec',
    layer: 'specify',
    status: 'spec',
    tagline: 'Architecture as a structured spec.',
    blurb:
      'A companion spec in the SpecsCore family for describing a system’s architecture and dependencies as a reviewable, machine-checkable graph — so the design of the thing is context, not tribal knowledge.',
    kills: ['doc-rot', 'complexity'],
    kind: 'Specification (emerging)',
  },

  // ── Understand ───────────────────────────────────────────────────────────
  {
    slug: 'datatug',
    section: 'tools',
    name: 'DataTug',
    layer: 'understand',
    status: 'released',
    tagline: 'Explore a database from its schema to its rows.',
    blurb: 'Inspect tables, columns and relationships, then write and run queries from the terminal or the DataTug web app.',
    kills: ['fragmentation'],
    home: 'https://datatug.app/en/',
    docs: 'https://github.com/datatug/datatug-cli#readme',
    repo: 'https://github.com/datatug/datatug-cli',
    kind: 'CLI and web application',
  },
  {
    slug: 'codegrapher',
    section: 'tools',
    name: 'CodeGrapher',
    layer: 'understand',
    status: 'beta',
    tagline: 'Code intelligence as a knowledge graph.',
    blurb:
      'Builds and queries a SQLite knowledge graph of every symbol, edge and file in a codebase. Written in Go — a single static binary, no runtime dependencies. Give your agent a map, not a guess.',
    kills: ['complexity', 'ai-context'],
    home: 'https://codegrapher.dev',
    docs: 'https://codegrapher.dev',
    kind: 'Go · single static binary',
  },
  {
    slug: 'tugql',
    section: 'specs',
    name: 'TugQL',
    layer: 'understand',
    status: 'beta',
    tagline: 'One query language for every data shape.',
    blurb:
      'An open, YAML-based query language for relational, document, API and graph-connected data. Ask one kind of question across many kinds of source.',
    kills: ['fragmentation', 'ai-context'],
    home: 'https://tugql.org',
    docs: 'https://tugql.org',
    kind: 'Open query language',
  },
  {
    // Placed beside TugQL because it is the surface that reads what TugQL and
    // DataTug return. It is a product rather than a developer tool, so if this
    // catalogue should stay strictly tools, this entry is the one to drop.
    slug: 'dashboardius',
    section: 'tools',
    name: 'Dashboardius',
    layer: 'understand',
    status: 'beta',
    tagline: 'Any data. Your metrics. One view.',
    blurb:
      'Dashboards over the data DataTug already reaches. A board is literally a DataTug board — same JSON, no second schema — so changing a query changes every card that reads it. The homepage is itself a working board.',
    kills: ['fragmentation', 'chaos'],
    home: 'https://dashboardius.com',
    repo: 'https://github.com/sneat-co/dashboardius',
    kind: 'Angular + PrimeNG app',
  },

  // ── Store ────────────────────────────────────────────────────────────────
  {
    slug: 'ingitdb',
    section: 'tools',
    name: 'inGitDB',
    layer: 'store',
    status: 'beta',
    tagline: 'A database that lives in Git.',
    blurb:
      'Structured data as files in your repository — schemas, records and materialized views, versioned and diff-able. The knowledge travels with the code that uses it.',
    kills: ['own-data', 'fragmentation'],
    home: 'https://ingitdb.com',
    docs: 'https://ingitdb.com',
    kind: 'Git-native datastore',
  },
  {
    slug: 'openvaultdb',
    section: 'specs',
    name: 'OpenVaultDB',
    layer: 'store',
    status: 'spec',
    tagline: 'Own your data. Grant narrow access.',
    blurb:
      'A user-controlled private data vault and database layer for applications and AI agents: own the data, publish schemas as ModelSpec, grant narrow capabilities, audit every access, and move between storage providers without trusting any one backend.',
    kills: ['own-data', 'ai-context'],
    repo: 'https://github.com/openvaultdb/openvaultdb',
    kind: 'Specification-first',
  },

  // ── Build ────────────────────────────────────────────────────────────────
  {
    slug: 'dalgo',
    section: 'libraries',
    name: 'DALgo',
    layer: 'build',
    status: 'stable',
    tagline: 'One data API. Any backend.',
    blurb:
      'A database abstraction layer for Go: one small, consistent API for records, queries, transactions, hooks and schema-aware key mapping, while the storage backend stays an implementation choice.',
    kills: ['reuse', 'complexity'],
    home: 'https://dalgo.io',
    docs: 'https://dalgo.io',
    kind: 'Go library',
  },
  {
    slug: 'bots-go-framework',
    section: 'libraries',
    name: 'bots-go-framework',
    layer: 'build',
    status: 'beta',
    tagline: 'Build bots, not boilerplate.',
    blurb:
      'A Go framework for conversational apps across Telegram, WhatsApp and more: a typed runtime and one codebase that reaches many platforms.',
    kills: ['reuse'],
    home: 'https://github.com/bots-go-framework',
    repo: 'https://github.com/bots-go-framework',
    kind: 'Go framework',
  },

  // ── Verify ───────────────────────────────────────────────────────────────
  {
    slug: 'chatwright',
    section: 'tools',
    name: 'Chatwright',
    layer: 'verify',
    status: 'beta',
    tagline: 'Chat platforms, faithfully emulated.',
    blurb:
      'The open-source local runtime for deterministic conversational-app testing. Write one platform-neutral scenario; Chatwright emulates Telegram or WhatsApp APIs, drives a real bot over HTTP, and captures its replies and latency.',
    kills: ['chaos', 'complexity'],
    home: 'https://chatwright.dev',
    repo: 'https://github.com/chatwright/chatwright',
    kind: 'Go CLI + test runtime',
  },
  {
    slug: 'rehearse',
    section: 'tools',
    name: 'Rehearse',
    layer: 'verify',
    status: 'beta',
    tagline: 'Run your specs. Prove the promises.',
    blurb:
      'Turns Markdown scenarios into executable bash, SQL and HTTP checks that prove software does what its documentation promises — without glue code or mocks.',
    kills: ['doc-rot', 'chaos'],
    home: 'https://rehearse.ink/',
    repo: 'https://github.com/specscore/rehearse',
    docs: 'https://specscore.org/rehearse',
    kind: 'Executable Markdown scenarios',
  },

  // ── Workbench ────────────────────────────────────────────────────────────
  {
    slug: 'wb',
    section: 'tools',
    route: 'workbench',
    name: 'Sneat Workbench',
    layer: 'workbench',
    status: 'beta',
    tagline: 'Fleet-wide ops for all your repos.',
    blurb:
      'Use the wb CLI to sync clones, coordinate changes across Git worktrees and run checks across repositories.',
    kills: ['chaos', 'complexity'],
    home: 'https://sneat.dev/workbench/',
    docs: 'https://sneat.dev/workbench/docs/',
    repo: 'https://github.com/sneat-dev/wb',
    kind: 'Go CLI · fleet operations',
  },
  {
    slug: 'cockpit',
    section: 'tools',
    name: 'Sneat Cockpit',
    layer: 'workbench',
    status: 'beta',
    tagline: 'Your development command centre.',
    blurb: 'Connect a development machine to your Sneat Co. account. Use local Cockpit to follow active work from a task to its agent, Git worktree and machine.',
    kills: ['fragmentation', 'chaos'],
    home: 'https://sneat.dev/cockpit/',
    docs: 'https://sneat.dev/cockpit/docs/',
    repo: 'https://github.com/sneat-dev/cockpit',
    kind: 'Web application',
  },
];

/** Technical pages retained for existing links, outside the public catalogue. */
export const COMPATIBILITY_PRODUCTS: Product[] = [
  {
    slug: 'modelspec',
    section: 'specs',
    name: 'ModelSpec',
    layer: 'specify',
    status: 'spec',
    tagline: 'A technical format for logical data models.',
    blurb:
      'ModelSpec describes logical data models independently of storage engines, programming languages and API layers. Within MeaningGraph, it is a format for structural definitions; links to shared semantic definitions are optional.',
    kills: [],
    home: 'https://modelspec.org',
    docs: 'https://github.com/specscore/modelspec',
    repo: 'https://github.com/specscore/modelspec',
    kind: 'Logical model format',
  },
];

export const productBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug || p.route === slug) ??
  COMPATIBILITY_PRODUCTS.find((p) => p.slug === slug);

export const productPath = (product: Product): string =>
  `/${product.route ?? product.slug}/`;

export const productsInLayer = (id: LayerId): Product[] =>
  PRODUCTS.filter((p) => p.layer === id);

export const STATUS_LABEL: Record<Status, string> = {
  released: 'Released',
  stable: 'Stable',
  beta: 'Beta',
  spec: 'Spec',
  'coming-soon': 'Coming soon',
};
