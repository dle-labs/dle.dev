# dle.dev

Personal site and blog for Daniel L. Einars, built with Effect UI (`effect/ui`), Tailwind CSS v4 and
GSAP, prerendered with Vite and deployed to Cloudflare Pages.

## Overview

- Home page with resume-style sections for skills, work experience, education, certificates, and
  about
- Blog index and article pages backed by local Markdown files with component islands
- Theme preference persisted via the `dle-theme` cookie
- Every page is prerendered to static HTML and hydrated in the browser

## Stack

- Effect 4: `effect/ui`, `effect/ui/html`, `effect/ui/kit`
- TypeScript, type-checked with tsrs
- oxlint (type-aware, via `tsrs-lint`) and oxfmt
- Tailwind CSS 4
- GSAP
- Vite
- Cloudflare Pages
- pnpm

## Getting Started

Install dependencies:

```sh
pnpm install
```

Start local development:

```sh
pnpm dev
```

Run the main checks:

```sh
pnpm check
pnpm lint
pnpm build
```

## Available Scripts

- `pnpm dev` - start the Vite dev server with server rendering
- `pnpm check` - type-check with `tsrs --noEmit`
- `pnpm lint` - check formatting with oxfmt and lint with type-aware oxlint
- `pnpm lint:fix` - format and fix lint issues where possible
- `pnpm format` - format the repo with oxfmt
- `pnpm build` - prerender every page to `dist/`
- `pnpm preview` - build, then serve `dist/` locally with Wrangler
- `pnpm cf:prod` - deploy to Cloudflare Pages on the `master` branch
- `pnpm bnd` - build, then deploy

## Content

Blog posts live in `src/content/blog/*.md`. The `effect/ui/html/MarkdownVite` plugin compiles them
at build time and checks them against the vocabulary in `src/lib/content/blog-vocabulary.ts`:

- frontmatter: `title`, `description`, and optional `publishedAt`, `updatedAt`, `author`
- block islands: `:::Callout{variant="tip" title="…"}`, `:::Terminal{title="…"}`,
  `:::Window{title="…"}`, and `::::Tabs{tabs="a:Label A|b:Label B"}` around one
  `:::TabPanel{value="a"}` per tab

Raw HTML is not allowed in posts. `src/lib/content/blog.ts` loads the posts, sorts them by publish
date and resolves a post by slug.

## Project Structure

```text
index.html               HTML template (theme script, <!--app-html--> marker)
build/sitemap.ts         Vite plugin that writes sitemap.xml
build/inline-css.ts      Vite plugin that inlines the stylesheet into the HTML
src/
  App.ts                 Root component: shell, routing, hosted providers
  routes.ts              Typed routes
  entry.client.ts        Hydrates the prerendered page
  entry.server.ts        Server rendering and the list of prerendered paths
  pages/                 One component per route
  content/blog/          Blog posts in Markdown
  lib/components/        Components and view functions
  lib/animation/         GSAP timelines and the Mounts that run them
  lib/state/             Hosted provider for the theme
  styles/app.css         Tailwind entry and theme tokens
public/                  Static files, including Cloudflare `_headers`
```

## Deployment

`pnpm build` uses the `effect/ui/html/HtmlServerVite` plugin to build the client, render every path
in `prerender` (see `src/entry.server.ts`), and write `dist/`. Cloudflare Pages serves `dist/` as
static files, with cache headers from `public/_headers` and `404.html` for unknown paths. GitHub
Actions deploy through Wrangler via `cloudflare/wrangler-action`.

## Notes

- Pre-commit hooks are managed with [Lefthook](https://lefthook.dev/) (`lefthook.yml`).
