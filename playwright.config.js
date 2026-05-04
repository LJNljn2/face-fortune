import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30000,
  projects: [
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: true,
        baseURL: 'http://localhost:5174',
      },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5174',
    reuseExistingServer: true,
    timeout: 15000,
  },
});
