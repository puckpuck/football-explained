import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4329/football-explained/";

/** Tests run against the built site. Run `pnpm build` first. */
export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: !!process.env.CI,
  use: { baseURL: url },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 800 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "pnpm preview --port 4329 --ignore-lock", url, reuseExistingServer: !process.env.CI },
});
