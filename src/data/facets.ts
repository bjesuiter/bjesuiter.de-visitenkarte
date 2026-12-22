// Content for the opt-in "Facetten" homepage (FACETS_HOMEPAGE=true).
// Profile links come from `profiles.ts`; this file only holds what the
// facets layout shows on top of them. Copy is provisional and kept short.
import type { SupportedLocale } from "./profiles";

export type FacetId =
  "dev" | "codemonument" | "freelancing" | "business" | "private";

export const facetOrder: FacetId[] = [
  "dev",
  "codemonument",
  "freelancing",
  "business",
  "private",
];

export interface PinnedRepo {
  name: string;
  href: string;
  language: string;
  description?: string;
}

export interface BlogPost {
  title: string;
  href: string;
  date: string;
}

// Pinned repositories on github.com/bjesuiter. Names, languages and
// descriptions only: no counts, so nothing here goes stale silently.
export const pinnedRepos: PinnedRepo[] = [
  {
    name: "push-to-git",
    href: "https://github.com/bjesuiter/push-to-git",
    language: "JavaScript",
    description:
      "CLI to deploy to external git repositories or remote branches with onPush webhooks",
  },
  {
    name: "macos-file-summoner",
    href: "https://github.com/bjesuiter/macos-file-summoner",
    language: "Shell",
    description: "Finder extension that creates new files in two clicks",
  },
  {
    name: "capacitor-sync-version-cli",
    href: "https://github.com/bjesuiter/capacitor-sync-version-cli",
    language: "JavaScript",
    description:
      "Syncs the npm package version to Capacitor Android and iOS projects",
  },
  {
    name: "serializr-helpers",
    href: "https://github.com/bjesuiter/serializr-helpers",
    language: "TypeScript",
    description: "Helpers and PropertySchemas for mobxjs/serializr",
  },
  {
    name: "rxjs-pipes",
    href: "https://github.com/bjesuiter/rxjs-pipes",
    language: "TypeScript",
  },
];

const blogBase = "https://blog.codemonument.com/posts/";

// The two newest posts get their header image on the page (see FacetsHome).
export const latestPosts: BlogPost[] = [
  {
    title: "Saving References – My First OpenClaw UseCase",
    href: `${blogBase}2026-04-10-references-my-first-openclaw-usecase`,
    date: "2026-04-10",
  },
  {
    title: "You're sleeping on Deno Deploy – Part 1: Static Astro Deployments",
    href: `${blogBase}2025-06-15-deno-deploy-pt1-static-deploy`,
    date: "2025-06-15",
  },
];

export const olderPosts: BlogPost[] = [
  {
    title: "How to import CSS Files from an ESModule in 2023",
    href: `${blogBase}2022-12-07-css-imports-from-esm`,
    date: "2022-12-07",
  },
  {
    title: "Arriving on Fresh Islands: tRPC!",
    href: `${blogBase}2022-11-03-trpc-in-fresh-islands`,
    date: "2022-11-03",
  },
  {
    title: "Node Basics – The package.json for Library Authors",
    href: `${blogBase}2022-02-03-npm-basics-the-package-json-for-library-authors`,
    date: "2022-02-03",
  },
];

export const supportLinks = [
  {
    href: "https://ko-fi.com/codemonument",
    icon: "simple-icons:kofi",
    label: "Ko-fi",
  },
  {
    href: "https://railway.com?referralCode=bjesuiter",
    icon: "simple-icons:railway",
    label: "Railway",
  },
];

export interface FacetsCopy {
  navAriaLabel: string;
  facetsNavAriaLabel: string;
  languageSwitchLabel: string;
  languageSwitchAriaLabel: string;
  cvLabel: string;
  supportLabel: string;
  heroLine1: string;
  heroLine2: string;
  portraitAlt: string;
  overviewAriaLabel: string;
  facetLabels: Record<FacetId, string>;
  tiles: Record<FacetId, { title: string; meta: string }>;
  devKicker: string;
  pinnedCaption: string;
  codemonumentKicker: string;
  crystalAlt: string;
  latestPostsLabel: string;
  consultingAlt: string;
  businessNote: string;
  phonePlaceholder: string;
  endTitle: string;
  cvOpen: string;
  cvPrint: string;
  supportAll: string;
  dateLocale: string;
}

const copyDe: FacetsCopy = {
  navAriaLabel: "Hauptnavigation",
  facetsNavAriaLabel: "Facetten",
  languageSwitchLabel: "EN",
  languageSwitchAriaLabel: "Zur englischen Version wechseln",
  cvLabel: "Lebenslauf",
  supportLabel: "Support",
  heroLine1: "Ein Mensch.",
  heroLine2: "Fünf Facetten.",
  portraitAlt: "Porträt von Benjamin Jesuiter",
  overviewAriaLabel: "Übersicht der Facetten",
  facetLabels: {
    dev: "Dev",
    codemonument: "CodeMonument",
    freelancing: "Freelance",
    business: "Business",
    private: "Privat",
  },
  tiles: {
    dev: { title: "Code & Pakete", meta: "github · npm · bluesky · x" },
    codemonument: {
      title: "Open Source, in English",
      meta: "github · jsr · npm · blog",
    },
    freelancing: { title: "Beratung", meta: "consulting.jesuiter.com" },
    business: { title: "LinkedIn & XING", meta: "" },
    private: { title: "Fotos & Food", meta: "3× Instagram" },
  },
  devKicker: "Fullstack & Web",
  pinnedCaption: "Gepinnt auf GitHub",
  codemonumentKicker: "OSS · English",
  crystalAlt: "Amethyst-Kristall aus dem CodeMonument-Banner",
  latestPostsLabel: "Neu im Blog",
  consultingAlt: "Startseite von consulting.jesuiter.com",
  businessNote: "Antwort hier eher langsam",
  phonePlaceholder: "Platzhalter · privates Handyfoto",
  endTitle: "Lebenslauf & Support",
  cvOpen: "Lebenslauf öffnen",
  cvPrint: "Drucken / PDF",
  supportAll: "Alle Optionen",
  dateLocale: "de-DE",
};

const copyEn: FacetsCopy = {
  navAriaLabel: "Main navigation",
  facetsNavAriaLabel: "Facets",
  languageSwitchLabel: "DE",
  languageSwitchAriaLabel: "Switch to the German version",
  cvLabel: "CV",
  supportLabel: "Support",
  heroLine1: "One person.",
  heroLine2: "Five facets.",
  portraitAlt: "Portrait of Benjamin Jesuiter",
  overviewAriaLabel: "Overview of the facets",
  facetLabels: {
    dev: "Dev",
    codemonument: "CodeMonument",
    freelancing: "Freelance",
    business: "Business",
    private: "Private",
  },
  tiles: {
    dev: { title: "Code & packages", meta: "github · npm · bluesky · x" },
    codemonument: {
      title: "Open source, in English",
      meta: "github · jsr · npm · blog",
    },
    freelancing: { title: "Consulting", meta: "consulting.jesuiter.com" },
    business: { title: "LinkedIn & XING", meta: "" },
    private: { title: "Photos & food", meta: "3× Instagram" },
  },
  devKicker: "Full-stack & web",
  pinnedCaption: "Pinned on GitHub",
  codemonumentKicker: "OSS · English",
  crystalAlt: "Amethyst crystal from the CodeMonument banner",
  latestPostsLabel: "Latest posts",
  consultingAlt: "Home page of consulting.jesuiter.com",
  businessNote: "Slower replies here",
  phonePlaceholder: "Placeholder · private phone photo",
  endTitle: "CV & support",
  cvOpen: "Open CV",
  cvPrint: "Print / PDF",
  supportAll: "All options",
  dateLocale: "en-GB",
};

export const facetsCopy: Record<SupportedLocale, FacetsCopy> = {
  de: copyDe,
  en: copyEn,
};
