import { defineConfig, devices } from "@playwright/test";

const testUrl = "http://127.0.0.1:5174";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  webServer: {
    command: "npm run dev -- --port 5174 --strictPort",
    url: testUrl,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  use: {
    baseURL: testUrl,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "desktop-edge",
      use: { ...devices["Desktop Chrome"], channel: "msedge", viewport: { width: 1440, height: 980 } },
    },
    {
      name: "mobile-edge",
      use: { ...devices["Pixel 7"], channel: "msedge" },
    },
  ],
});
