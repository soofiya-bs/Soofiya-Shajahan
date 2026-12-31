import { defineConfig } from "@playwright/test";

const port = 3100;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  // PW_CHANNEL=chrome uses the installed Chrome instead of downloading a browser.
  use: { baseURL: `http://localhost:${port}`, channel: process.env.PW_CHANNEL, trace: "on-first-retry" },
  projects: [
    { name: "mobile", use: { viewport: { width: 375, height: 812 } } },
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: { command: `npm run start -- -p ${port}`, url: `http://localhost:${port}`, reuseExistingServer: false, env: { ASSISTANT_ENABLED: "false" } },
});
