// @ts-check
import { defineConfig } from "astro/config";
import pagefind from "astro-pagefind";

// https://astro.build/config
export default defineConfig({
  site: "https://pova.cc",
  build: {
    format: "directory",
  },
  integrations: [pagefind()],
});
