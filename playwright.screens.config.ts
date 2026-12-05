import { defineConfig, devices } from "@playwright/test";

// Screenshots for design reviews: `npx playwright test -c playwright.screens.config.ts`.
export default defineConfig({
  testDir: "e2e",
  testMatch: "**/*.shot.ts",
  reporter: "list",
  timeout: 60_000,
  use: { baseURL: "http://localhost:4173" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run build && npx vite preview --port 4173 --strictPort",
    url: "http://localhost:4173",
    timeout: 120_000,
  },
});
