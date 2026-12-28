import { createHash } from "node:crypto";
import { defineConfig, devices } from "@playwright/test";

/* Several worktrees can run tests at once. Each folder gets its own port, so that no run tests the build of
   another one. */
const port = 5000 + (parseInt(createHash("sha1").update(process.cwd()).digest("hex").slice(0, 8), 16) % 1000);
const url = `http://localhost:${port}/football-explained/`;

/** Tests with this tag also run in WebKit, the engine of Safari. They touch every section. */
const SAFARI = /@safari/;

/** Tests run against the built site. Run `pnpm build` first. */
export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: !!process.env.CI,
  use: { baseURL: url },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 800 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
    {
      name: "safari",
      grep: SAFARI,
      use: { ...devices["Desktop Safari"], viewport: { width: 1440, height: 800 } },
    },
    { name: "iphone", grep: SAFARI, use: { ...devices["iPhone 15"] } },
  ],
  webServer: { command: `pnpm preview --port ${port} --ignore-lock`, url, reuseExistingServer: false },
});
