# Astro + Keystatic Starter

A static-first website starter built with **Astro 7**, **Keystatic CMS**, and **Tailwind CSS v4**.

Engineered for fast delivery, zero database maintenance, Git-backed CMS management, and modular section composition.

---

## Documentation Index

| Guide | Description |
|---|---|
| [**AGENCY_STANDARDS.md**](docs/AGENCY_STANDARDS.md) | SOP for Git branching, staging vs. production, client handoff, and multi-page rules. |
| [**START_FROM_SCRATCH.md**](docs/START_FROM_SCRATCH.md) | How to wipe the demo and build a new project from scratch (`npm run reset:blank`). |
| [**DESIGN.md**](DESIGN.md) | Design standard: tokens, type scale, atomic component structure, heading and accessibility rules. |
| [**docs/SEO.md**](docs/SEO.md) | SEO and GEO setup: sitemap, robots, JSON-LD, llms.txt, redirects, GA4 + CookieYes consent, Search Console. |
| [**docs/SECURITY.md**](docs/SECURITY.md) | Security: CMS gate on live sites, API hardening, Turnstile, security headers and CSP. |
| [**AGENTS.md**](AGENTS.md) | Rules for AI coding agents working in this repo. |

Full index: [`docs/README.md`](docs/README.md).

---

## Scripts & Custom Commands

The default package manager is **npm** (`package-lock.json` is the committed lockfile). pnpm also works if you prefer it: `pnpm install` and `pnpm run <script>`. Its lockfile is git-ignored, so commit dependency changes through npm (`npm install <pkg>`) so `package-lock.json` stays the source of truth.

| Command | Purpose | Example / Notes |
|---|---|---|
| `npm run dev` | Starts local Astro dev server with hot reload | Runs on `http://localhost:4321` |
| `npm run build` | Builds the production bundle | Content pages are prerendered to static HTML; `/keystatic` runs on the `@astrojs/node` server |
| `npm run check` | Type checks the project (`astro check`) | Run before every pull request; CI runs it with the build |
| `npm run hooks:install` | Turns on the gitleaks pre-commit secret scan | Once per clone; needs gitleaks installed (`docs/SECURITY.md`) |
| `npm run preview` | Previews the compiled production build locally | Tests the production build before deployment |
| `npm run make:section <name>` | **Scaffolds a new modular section** | Generates component + prints Keystatic & renderer snippets |
| `npm run reset:blank` | **Wipes demo & resets to blank canvas** | Prepares clean boilerplate for a new project |

---

## Quick Start

### 1. Configure Local Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 2. Start Dev Server
```bash
npm run dev
```
Open:
* **Website**: [http://localhost:4321](http://localhost:4321)
* **Keystatic Admin**: [http://localhost:4321/keystatic](http://localhost:4321/keystatic)

---

## The Modular Section Engine

All pages are assembled from modular section blocks stored as JSON in `src/content/pages/*.json`.

### Adding a New Custom Section:
Run the section scaffolder:
```bash
npm run make:section faq
```
This creates `src/components/sections/FaqSection.astro` and outputs the copy-paste snippets for:
1. `keystatic.config.ts` (CMS schema)
2. `src/components/SectionRenderer.astro` (Renderer switch case)

---

## Instructions for AI Coding Agents

See [`AGENTS.md`](AGENTS.md) — it is the single source of truth for agent rules.
