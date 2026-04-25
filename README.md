# ClaudeBrick

**Find the right repos for Claude. Skip the junk.**

ClaudeBrick is a frontend-heavy demo MVP for discovering, comparing, and mock-installing Claude-compatible GitHub repos, skill packs, and agent add-ons.

This project is intentionally **demo-first**:
- curated mock data
- believable install UX
- local stack builder
- no production backend
- no real GitHub ingestion
- no real Claude API integration

---

## Product concept

Claude users often install random repos with unclear value, outdated docs, or poor Claude fit.
ClaudeBrick gives a cleaner flow:

1. Search by need (design, research, memory, summarization, deployment, scraping, automation)
2. Compare options with metadata (complexity, token efficiency, compatibility)
3. Add only useful repos to a stack
4. Simulate install flow into a Claude workflow

---

## Stack

- **Next.js (App Router)**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui-style primitives** (local component implementations)
- **Framer Motion** (used for mock install modal transitions)
- **Local mock JSON/TS data**
- **LocalStorage state** for stack, saved items, compare list, and stack purpose

---

## Core pages

- `/` — Landing page
- `/discover` — Search + filters + result cards + empty/loading states
- `/categories` — Category browser
- `/categories/[slug]` — Category-specific listing
- `/repos/[slug]` — Repo details with compatibility, install steps, related repos
- `/stack` — My Stack builder (reorder, remove, queue/install status)
- `/compare` — Side-by-side repo comparison (up to 3)

---

## Repo structure

```bash
app/
  compare/
  discover/
  categories/
  repos/
  stack/
components/
  catalog/
  common/
  compare/
  layout/
  providers/
  repo/
  stack/
  ui/
data/
  categories.ts
  featured-lists.ts
  repos.ts
hooks/
  use-local-storage.ts
lib/
  filters.ts
  storage.ts
  types.ts
  utils.ts
```

---

## Local development

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

Build production bundle:

```bash
npm run build
npm run start
```

---

## What is mocked

### Mocked intentionally
- GitHub repository data and metadata
- compatibility scoring
- token impact labels
- popularity and saves
- install flow and install success states
- stack persistence (localStorage only)

### Not implemented (by design)
- real auth
- real GitHub API sync/ingestion
- real Claude integration
- real package/repo install automation
- backend database/services

---

## Data model highlights

Includes frontend-first types for:
- `RepoItem`
- `Category`
- `Tag`
- `CompatibilityProfile`
- `InstallMethod`
- `TokenImpact`
- `UseCase`
- `StackItem`
- `Collection`
- `FeaturedList`

---

## Future integration ideas

- GitHub ingestion pipeline with freshness scoring
- real verification pipeline for Claude compatibility
- user auth + cloud-synced stacks
- install adapters for Claude Desktop/Code/API workflows
- token telemetry dashboard from real usage

---

## Notes

This repository is built to be **believable in demos** and **easy to extend into a real product** without overengineering the first version.
