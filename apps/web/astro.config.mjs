import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://puckpuck.github.io",
  base: "/football-explained",
  trailingSlash: "always",
  integrations: [react(), sitemap({ filter: (page) => !page.endsWith("/offline/") })],
});
