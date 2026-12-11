## Project Configuration

- **Language**: TypeScript
- **Package Manager**: pnpm
- **UI**: `effect/ui`, `effect/ui/html` and `effect/ui/kit` (Effect 4)
- **Tooling**: oxlint (type-aware, backed by tsrs), oxfmt, tsrs, Tailwind CSS 4, Vite

---

## General Instructions

- Always ask before launching the dev-server.
- Always ask before using the chrome-mcp

## Skill Loading

- Load skills dynamically based on the task instead of loading every available skill at the start of each session
- Before writing UI code, read the Effect UI guides bundled with the package: `node_modules/effect/AGENTS.md` (section "Building user interfaces with `effect/ui`") and `node_modules/effect/ai-docs/src/90_ui/*/LLMS.md`
- Load `commit` when the user asks to create a commit, draft a commit message, review a staged commit, or summarize changes into a commit message that follows the repo's commit-writing standards
- Load `changeset` when the user asks to add or review a Changeset, prepare release notes, decide whether a release-visible change needs version metadata, or create a `.changeset/*.md` entry for package `dle.dev`
- Load `frontend-design` for design-heavy work such as UI design, layout polish, visual refinement, landing pages, dashboards, or other requests where the main goal is the look and feel
- Load `ui-animation` for animation-related work such as transitions, motion polish, interaction feel, choreography, or animation review/debugging
- Load the GSAP skills only when the task involves animation or motion implementation
- When loading GSAP skills, load the smallest relevant set for the task:
  - `gsap-core` for general GSAP animation work
  - `gsap-frameworks` when implementing GSAP in Effect UI mounts or other framework components
  - `gsap-scrolltrigger` for scroll-based animation
  - `gsap-timeline` for sequenced or choreographed animations
  - `gsap-plugins` when a GSAP plugin is needed
  - `gsap-performance` when optimizing animation performance
  - `gsap-utils` when GSAP utility helpers are directly relevant
- Load other skills only when their domain clearly matches the request instead of treating them as universal baseline context

## UI Component Priorities

When building or refactoring UI, prefer the smallest correct composition from existing component libraries before writing bespoke markup.

### 1. Use Existing Kit Components First

Always first check whether the requested UI can be built from:

- the app's own view functions in `src/lib/components` (`Typography`, `Button`, `ButtonLink`, `Window`, `SectionIntro`)
- the unstyled, accessible components in `effect/ui/kit` (see the JSDoc in `node_modules/effect/dist/ui/kit/*.d.ts`)

Default approach:

- Before writing custom markup, check whether a local view function or a kit component already covers the pattern
- Style kit components once in an app view function or wrapper component, then reuse it
- Stateless wrappers are plain view functions of `h`; anything with state, Commands or Mounts is a component
- DOM and GSAP work goes in a `Mount`, never in `update` or `view`; I/O goes in a `Command.Service`
- For standard UI patterns like buttons, menus, dialogs, tooltips, tabs, accordions and navigation, attempt a kit-based solution first

### 2. For Advanced or Showpiece Components

If the request involves premium interactions, richer visuals, animated UI, hero sections, marquee moments, or other components intended to impress, evaluate established inspiration or implementation patterns from:

- https://aceternity.sveltekit.io/
- https://animation-svelte.vercel.app/
- https://motion-core.dev/
- https://sv-animations.vercel.app/

Do not copy blindly. Adapt patterns to the project's design language and keep the implementation maintainable.

### 3. Motion Expectations

Prefer motion that feels deliberate, premium, and visually memorable.

- Use GSAP for component transitions, staged reveals, scroll-linked effects, and more polished choreography where appropriate
- Avoid defaulting to plain CSS fade-in/fade-out transitions when the component is intended to feel premium
- Simple transitions are acceptable for utilitarian UI, but user-facing showcase sections should aim higher
- Favor layered motion, stagger, depth, masking, parallax, clip-path, blur, scale, and timing contrast when they improve the experience
- Motion should feel smooth and intentional, not noisy or ornamental for its own sake

### 4. Design Bar

Suggestions and implementations for visible UI should aim to wow and dazzle the visitor.

- Avoid generic layouts and safe, overly familiar component styling when the task allows a more expressive direction
- Prefer premium, high-contrast, well-paced interactions over bland utility styling
- Preserve usability, accessibility, and performance while still pushing toward a more striking visual result

## Checks

- `pnpm check` runs `tsrs --noEmit`
- `pnpm lint` runs `oxfmt --check` and type-aware `oxlint` (it uses `tsrs-lint` as its type backend)
- `pnpm build` prerenders every page to `dist/`; a Markdown post outside the vocabulary in `src/lib/content/blog-vocabulary.ts` fails the build
