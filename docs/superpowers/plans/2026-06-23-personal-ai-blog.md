# Personal AI Blog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Astro static personal blog for an AI programmer and Vibe coder, ready for GitHub and Cloudflare Pages.

**Architecture:** Use Astro static pages with local TypeScript data modules and Markdown-friendly content directories. Keep page templates small, centralize sample content in typed data files, and reserve Cloudflare Pages deployment configuration without requiring runtime services.

**Tech Stack:** Astro, TypeScript, CSS, Markdown-oriented content files, Cloudflare Pages.

## Global Constraints

- Blog positioning: `AI 程序员 & Vibe 编码者 | 构建 Agent、系统提示与高效流程 | 热爱设计、编码，将想法转化为影响力`.
- Structure may reference `fatbobman.com/zh` information architecture, but must not copy its articles, titles, visual assets, brand copy, or exact styling.
- First version must not add login, comments, memberships, submission backend, database, or AdSense code.
- Public utility functions and exported helpers must include concise Chinese JSDoc comments covering purpose, parameters, returns, and failure cases when relevant.
- Do not run tests or builds unless the user explicitly requests it.

---

## File Structure

- `package.json`: Astro scripts and dependencies for Cloudflare Pages.
- `astro.config.mjs`: Astro static site configuration.
- `tsconfig.json`: TypeScript configuration.
- `src/styles/global.css`: Site-wide visual system and responsive layout.
- `src/data/site.ts`: Site metadata, navigation, collections, posts, weekly issues, and tips.
- `src/layouts/BaseLayout.astro`: Shared HTML frame, navigation, footer, and metadata.
- `src/components/PostList.astro`: Reusable article list component.
- `src/components/CollectionGrid.astro`: Reusable collection card grid.
- `src/pages/index.astro`: Homepage.
- `src/pages/articles/index.astro`: Article archive.
- `src/pages/articles/[slug].astro`: Article detail page.
- `src/pages/weekly/index.astro`: Weekly archive.
- `src/pages/weekly/[slug].astro`: Weekly detail page.
- `src/pages/tips/index.astro`: Tips archive.
- `src/pages/tips/[slug].astro`: Tip detail page.
- `src/pages/collections/index.astro`: Collection index.
- `src/pages/collections/[slug].astro`: Collection detail page.
- `src/pages/about.astro`: About page.
- `src/pages/rss.xml.ts`: RSS feed.
- `src/pages/sitemap.xml.ts`: Sitemap.
- `public/robots.txt`: Search crawler policy.
- `README.md`: Local writing and Cloudflare Pages deployment guide.

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/styles/global.css`
- Create: `public/robots.txt`

**Interfaces:**
- Produces: Astro project scripts: `npm run dev`, `npm run build`, `npm run preview`.
- Produces: global CSS class names used by all pages: `.site-shell`, `.section`, `.article-list`, `.tag`, `.card-grid`.

- [ ] **Step 1: Create Astro package metadata**

```json
{
  "name": "personal-ai-blog",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "@astrojs/rss": "^4.0.12",
    "astro": "^5.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 2: Create Astro and TypeScript config**

Create `astro.config.mjs` with static output and site placeholder. Create `tsconfig.json` extending Astro defaults.

- [ ] **Step 3: Create global CSS**

Define a restrained content-site visual system: light background, readable serif-like content scale, compact navigation, responsive lists, and collection cards.

- [ ] **Step 4: Create crawler policy**

Create `public/robots.txt` allowing indexing and referencing `/sitemap.xml`.

## Task 2: Content Data and Shared Layout

**Files:**
- Create: `src/data/site.ts`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/PostList.astro`
- Create: `src/components/CollectionGrid.astro`

**Interfaces:**
- Produces: `siteConfig`, `navItems`, `collections`, `posts`, `weeklyIssues`, `tips`.
- Produces: `getCollectionBySlug(slug: string)` returning one collection or `undefined`.
- Produces: `getPostsByCollection(slug: string)` returning matching posts.

- [ ] **Step 1: Define typed content data**

Create TypeScript types for posts, weekly issues, tips, and collections. Add concise Chinese JSDoc comments to exported helpers.

- [ ] **Step 2: Add original sample content**

Add original placeholder posts about Agent building, system prompts, Vibe Coding workflow, AI debugging, design-to-code, and personal knowledge systems.

- [ ] **Step 3: Build shared layout**

Create a shared layout with document metadata, navigation, main content slot, and footer links.

- [ ] **Step 4: Build reusable list components**

Create `PostList.astro` and `CollectionGrid.astro` so archive pages do not duplicate markup.

## Task 3: Pages and Archives

**Files:**
- Create: `src/pages/index.astro`
- Create: `src/pages/articles/index.astro`
- Create: `src/pages/articles/[slug].astro`
- Create: `src/pages/weekly/index.astro`
- Create: `src/pages/weekly/[slug].astro`
- Create: `src/pages/tips/index.astro`
- Create: `src/pages/tips/[slug].astro`
- Create: `src/pages/collections/index.astro`
- Create: `src/pages/collections/[slug].astro`
- Create: `src/pages/about.astro`

**Interfaces:**
- Consumes: data and components from Task 2.
- Produces: public routes `/`, `/articles/`, `/articles/[slug]/`, `/weekly/`, `/weekly/[slug]/`, `/tips/`, `/tips/[slug]/`, `/collections/`, `/collections/[slug]/`, `/about/`.

- [ ] **Step 1: Create homepage**

Homepage shows positioning, latest weekly issue, recent articles, tips, and featured collections.

- [ ] **Step 2: Create archive pages**

Archive pages list all posts, weekly issues, tips, and collections with consistent metadata and tags.

- [ ] **Step 3: Create content detail pages**

Use Astro `getStaticPaths()` to generate one page per article, weekly issue, and tip.

- [ ] **Step 4: Create collection detail pages**

Use Astro `getStaticPaths()` to generate one page per collection slug and show related posts.

- [ ] **Step 5: Create about page**

Explain the author positioning, writing topics, project direction, contact placeholder, and AdSense/privacy preparation note.

## Task 4: Feeds, Sitemap, and Documentation

**Files:**
- Create: `src/pages/rss.xml.ts`
- Create: `src/pages/sitemap.xml.ts`
- Create: `README.md`

**Interfaces:**
- Consumes: `siteConfig`, `posts`, `weeklyIssues`, `tips`.
- Produces: `/rss.xml`, `/sitemap.xml`, and deployment instructions.

- [ ] **Step 1: Create RSS feed**

Use `@astrojs/rss` to expose recent articles and weekly issues.

- [ ] **Step 2: Create sitemap**

Generate a simple static XML sitemap from known routes and collection slugs.

- [ ] **Step 3: Write README**

Document local commands, content editing locations, GitHub setup, and Cloudflare Pages settings.

- [ ] **Step 4: Static review only**

Do not run build or tests. Check file presence and scan for old emotional-blog wording, copied reference-site wording, and missing comments on exported helpers.

## Self-Review

- Spec coverage: tasks cover Astro scaffold, content model, homepage, archives, detail pages, collections, RSS, sitemap, README, and Cloudflare Pages settings.
- Placeholder scan: no `TBD`, `TODO`, or unspecified implementation steps remain.
- Type consistency: helper names are defined in Task 2 and consumed by Tasks 3 and 4.
- User constraint: plan explicitly avoids running tests or builds unless requested.
