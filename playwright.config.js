import { defineConfig, devices } from "@playwright/test";

process.loadEnvFile('e2e/.env');

export default defineConfig({
  testDir: "./e2e",
  workers: 1,

  use: {
    baseURL: "http://localhost:5173",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: false,
    env: { VITE_BASE_URL_API: "http://localhost:3000" },
  },
});
