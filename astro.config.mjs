// @ts-check
import { defineConfig } from "astro/config";
import pagefind from "astro-pagefind";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://pova.cc",
  output: "static",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  build: {
    format: "directory",
  },
  integrations: [pagefind(), sitemap()],
});
