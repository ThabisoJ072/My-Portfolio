// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// TODO: set `site` to the real address once the portfolio is deployed.
export default defineConfig({
  site: "https://example.com",
  output: "static",
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.endsWith("/404/") })],
});
