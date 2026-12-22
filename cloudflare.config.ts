import { defineConfig } from "cf/config";

export default defineConfig(({ mode }) => ({
  worker: {
    name: mode === "staging" ? "bjesuiter-astro-preview" : "bjesuiter-de-visitenkarte",
    compatibilityDate: "2026-12-11",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    ...(mode === "staging"
      ? {
          domains: ["astro-preview.bjesuiter.dev"],
          workersDev: false,
        }
      : {
          domains: ["bjesuiter.dev", "bjesuiter.de"],
          workersDev: false,
          previewUrls: true,
        }),
  },
}));
