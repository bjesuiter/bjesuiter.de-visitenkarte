# Visitenkarte

The site builds to static files in `dist/`. Use `bun run preview:cloudflare`
for a Cloudflare Workers Preview. See the [deployment guide](meta/cloudflare-deployment.md)
for account selection and the production DNS and HTTPS cutover.

## Original Concept

Initial idea for this project: build the page like a real-world contact card with
interactive 3D tilt that reacts to mouse movement. That concept is intentionally
parked for now because the interaction complexity was too high for the first
iteration.

## Icon Usage

- Find Icons here: `https://icon-sets.iconify.design/?query=astro`
  - alternative icon browser: https://icones.js.org/
- install necessary icon pack, for example: logos:
  `bun add @iconify-json/logos`
- use as `<Icon name="logos:github-icon" />`

## TODOs

- optimize images: https://www.youtube.com/watch?v=kGGnanUKM00
- add a full menu with "BJesuiter", "CodeMonument" und "Impressum"
- add complete localization as english and german!

## Facets homepage (feature flag)

An alternative homepage ("Facetten", design direction "Bühne") is built only
when the build-time flag is set:

```bash
FACETS_HOMEPAGE=true bun run build   # or: FACETS_HOMEPAGE=true bun run dev
```

- Unset or `false`: `/`, `/de/` and `/en/` render the current homepage.
- `true`: the same routes render `src/components/facets/FacetsHome.astro`.
- Any other value fails the build (`astro:env` schema in `astro.config.mjs`).
- Copy is provisional; links come from `src/data/profiles.ts`, extra content
  (pinned repos, blog posts) from `src/data/facets.ts`.
- Motion: facet stages stack via CSS scroll-driven animations (view
  timelines). Reduced motion and browsers without `animation-timeline` get a
  static overlap. The timeline links to `#home`, `#dev`, `#business`, `#social`
  and `#cv-support`. Direct links to `#codemonument`, `#freelancing`, `#private`,
  `#cv` and `#support` also work.

## Visual regression testing

This repo includes a local Playwright-based visual regression setup.

Current scope:

- homepage routes: `/de/` and `/en/`
- CV print routes: `/en/cv/print/` and `/de/lebenslauf/drucken/`
- print action behavior from `/en/cv/` and `/de/lebenslauf/`
- screenshots: homepage full-page screenshots plus approved print-page snapshots
- PDF checks: print preview page count matches the generated PDF page count
- browser: Chromium
- viewports:
  - `300x500`
  - `390x844`
  - `768x1024`
  - `1440x1200`
- server mode: `bun run build` + `bun run preview`

One-time browser install:

```bash
bunx playwright install chromium
```

Run the full validation path:

```bash
bun run test
```

Run only the visual checks:

```bash
bun run test:visual          # default homepage (FACETS_HOMEPAGE=false)
bun run test:visual:facets   # facets homepage (FACETS_HOMEPAGE=true)
```

Update baselines intentionally:

```bash
bun run test:visual:update
```

Notes:

- Baseline screenshots are committed to git.
- Snapshot updates are manual only.
- Homepage screenshots use reduced motion to capture the settled layout.
- Playwright HTML reports and temporary test output are written under `tmp/playwright/`.

## References

- Icon Packs used:
  - @iconify-json/ph (Phosphor Icons)
  - @iconify-json/logos
  - @iconify-json/ion

---

# Repo Log

## 2025-02-15 Upgrade tailwind to v4

```bash
bunx --bun @tailwindcss/upgrade
```
