const path = require('path');
const { defineConfig, devices } = require('../autox/node_modules/@playwright/test');

const testResultsDir = path.join(__dirname, 'test-results');
const htmlReportDir = path.join(__dirname, 'playwright-report');
const allureResultsDir = path.join(__dirname, 'allure-results');
const allurePlaywright = require.resolve('allure-playwright', {
  paths: [path.join(__dirname, '../autox')],
});

module.exports = defineConfig({
  testDir: __dirname,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.PLAYWRIGHT_WORKERS
    ? Number(process.env.PLAYWRIGHT_WORKERS)
    : process.env.CI
      ? 6
      : undefined,
  retries: 0,
  outputDir: testResultsDir,
  reporter: [
    ['list'],
    ['junit', { outputFile: path.join(testResultsDir, 'junit.xml') }],
    ['html', { outputFolder: htmlReportDir, open: 'never' }],
    [allurePlaywright, { resultsDir: allureResultsDir }],
  ],
  use: {
    baseURL: 'https://jitendersharma.dev',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ignoreHTTPSErrors: false,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
});
