import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig, envField } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://bjesuiter.dev",
  integrations: [
    icon({
      include: {
        bxl: ["github"],
        ph: [
          "x-logo-fill",
          "linkedin-logo-fill",
          "instagram-logo",
          "globe-fill",
          "printer-fill",
          "arrow-down",
          "arrow-up-right",
          "camera",
          "device-mobile-camera",
          "file-text",
          "fork-knife",
          "heart-fill",
          "terminal-window",
        ],
        ion: [
          "logo-xing",
          "logo-stackoverflow",
          "logo-npm",
          "home",
          "document-text",
          "heart",
          "language",
        ],
        "simple-icons": [
          "jsr",
          "bluesky",
          "kofi",
          "railway",
          "twitch",
          "youtube",
        ],
      },
    }),
  ],
  env: {
    schema: {
      // Build-time opt-in for the "Facetten" homepage on /, /de/ and /en/.
      // Unset or "false" keeps the current homepage. Accepts only "true"/"false".
      FACETS_HOMEPAGE: envField.boolean({
        context: "server",
        access: "public",
        default: false,
      }),
    },
  },
  output: "static",
  // vite config needed for astro-font
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      external: [
        "node:buffer",
        "node:path",
        "node:fs",
        "node:os",
        "node:crypto",
      ],
    },
    resolve: {
      alias: {
        path: "node:path",
        fs: "node:fs",
        os: "node:os",
        crypto: "node:crypto",
      },
    },
  },
});
