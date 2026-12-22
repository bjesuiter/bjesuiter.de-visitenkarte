# Repository Guidelines

## Project Structure & Module Organization

This repository is a static Astro site.

- `src/pages/`: route entry points (`index.astro`).
- `src/components/`: reusable UI components (for example `Visitenkarte.astro`, `Social-Link.astro`).
- `src/layouts/`: shared page shells (`Layout.astro`).
- `src/css/`: global and reset styles.
- `src/assets/` and `public/`: images and static assets.
- Root config: `astro.config.mjs`, `cloudflare.config.ts`, `tsconfig.json`, `bunfig.toml`.

## Build, Test, and Development Commands

Use Bun for local workflows:

- `bun install`: install dependencies.
- `bun run dev` (or `bun run start`): run local Astro dev server with declared project dependencies.
- `bun run dev:portless`: run the local Astro dev server via `bgproc` and `portless` when those global CLIs are installed.
- Prefer `bun run dev:portless` for local serving in this repo when `bgproc` and `portless` are available; otherwise use `bun run dev` instead of ad-hoc servers like Python HTTP servers.
- Use `bgproc` to run long-lived dev servers or other background processes when available.
- Keep bgproc-managed dev servers running after testing; only stop them when the user explicitly asks.
- `bun run check`: run Astro and TypeScript diagnostics.
- `bun run build`: produce static output in `dist/`.
- `bun run preview`: preview the built site.
- `bun run test`: run diagnostics, build, and visual regression tests for both homepage flag states.
- `bun run test:visual`: build the site with `FACETS_HOMEPAGE=false` and run Playwright visual tests.
- `bun run test:visual:facets`: build with `FACETS_HOMEPAGE=true` and run `tests/visual/facets-home.spec.ts`.
- `bun run prettier`: format all files with Prettier.

Feature flag:

- `FACETS_HOMEPAGE` (build time, `true`/`false`, default `false`) switches `/`, `/de/` and `/en/` to the opt-in "Facetten" homepage (`src/components/facets/FacetsHome.astro`, content in `src/data/facets.ts`). Unset keeps the current homepage. Example: `FACETS_HOMEPAGE=true bun run build`. Any other value fails the build.
- Keep profile links in `src/data/profiles.ts`; both homepages read them.

Deployment note:

- `bun run preview:cloudflare`: build and upload `dist/` as a Cloudflare Workers Preview.
- `bun run preview:cloudflare:staging`: deploy to the staging hostname. See the [Cloudflare deployment guide](meta/cloudflare-deployment.md) for account selection and production cutover.

## Coding Style & Naming Conventions

- Follow existing Astro + TypeScript strict setup (`tsconfig` extends `astro/tsconfigs/strict`).
- Use 2-space indentation in `.astro`, `.ts`, `.css`, and config files.
- Keep component files consistent with current naming style in this repo (`PascalCase` or `Pascal-Kebab`, e.g. `Social-Link.astro`).
- Use Tailwind utility classes and Astro `class:list` patterns where conditional styling is needed.
- CSS approach: mobile-first. Define base styles as the default, then use media breakpoints to overwrite parts or all of an element’s base styles.
- Run `bun run prettier` before opening a PR.

## CV Website / Print Coupling

- `src/data/cv.ts` is the shared source of truth for localized CV content.
- `src/components/CVDocument.astro` renders the website CV.
- `src/components/CVPrint.astro` renders the print CV.
- `src/pages/en/cv.astro` and `src/pages/de/lebenslauf.astro` use `CVDocument.astro`.
- `src/pages/en/cv/print.astro` and `src/pages/de/lebenslauf/drucken.astro` use `CVPrint.astro`.
- If the data for `en` or `de` changes in `src/data/cv.ts`, both website and print should update together.
- If a website CV change introduces or uses data that is not present in the print version, ask the user whether the same data should also be added to the print version.
- If the answer is no, record that decision as an exception in this section.

Current exceptions:

- None.

## Testing Guidelines

This repo has committed Playwright visual tests under `tests/visual/`.

Minimum validation before merge:

- `bun run test` must succeed. This runs `astro check`, builds the site, and runs Playwright visual tests.
- `bun run preview` and manually verify core page rendering, responsive layout, print CV rendering, and social link behavior.
- For UI changes, include before/after screenshots in the PR.
- For intentional visual changes, update Playwright snapshots with `bun run test:visual:update`.

## Commit & Pull Request Guidelines

Recent history favors short, imperative commit messages, often with a type prefix:

- Preferred format: `<type>: <summary>` (examples: `fix: ...`, `refactor: ...`, `upgrade deps`).
- Keep commits focused on one concern.
- PRs should include: purpose, key changes, manual test steps, and screenshots for visual updates.
- Link related issue/task IDs when available.
