import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: '__tests__/e2e',
  use: {
    baseURL: 'https://example.com',
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
  },
  timeout: 60000,
  expect: {
    timeout: 5000
  },
  reporter: [['list'], ['json', { outputFile: 'test-results.json' }]],
});