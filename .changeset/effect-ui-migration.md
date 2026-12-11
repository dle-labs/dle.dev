---
'dle.dev': major
---

Rebuild the site on Effect UI (`effect/ui`, `effect/ui/html`, `effect/ui/kit`) in place of SvelteKit
and Svelte. Every page is now prerendered to static HTML and hydrated in the browser. Blog posts
move from mdsvex to Markdown with component islands. Linting and formatting move from ESLint and
Prettier to type-aware oxlint (backed by tsrs) and oxfmt, and type checking moves to tsrs.
