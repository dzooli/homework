import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  expect: {
    timeout: 10_000
  },
  globalTimeout: process.env.CI ? 30 * 60 * 1000 : undefined,
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ["html"],
    ["list"],
    ["junit", { outputFile: "results.xml" }]
  ],
  use: {
    trace: "on-first-retry",
    screenshot: "on",
  },

  projects: [
    {
      name: "e2e-chromium",
      testDir: "tests/e2e",
      use: {
        baseURL: "http://localhost:4200",
        ...devices["Desktop Chrome"]
      },
      webServer: {
        command: "npm --prefix frontend run start",
        url: "http://localhost:4200",
        reuseExistingServer: !process.env.CI,
      }
    },
    {
      name: "api",
      testDir: "tests/api",
      use: {
        baseURL: "http://localhost:3000/",
      },
      webServer: {
        command: "npm --prefix backend run start",
        url: "http://localhost:3000",
        reuseExistingServer: !process.env.CI,
      }
    }
  ],

});
