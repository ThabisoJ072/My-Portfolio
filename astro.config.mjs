// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The public address comes from SITE_URL (set in render.yaml), so changing
// the domain never needs a code change.
export default defineConfig({
  site: process.env.SITE_URL ?? "https://thabiso-bosetsi.onrender.com",
  output: "static",
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.endsWith("/404/") })],
});
