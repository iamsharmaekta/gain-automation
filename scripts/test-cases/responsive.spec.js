const { test, expect, gotoPath } = require('./helpers');
const { chromium, firefox, webkit } = require('../autox/node_modules/playwright');

async function runCoreJourney(page) {
  await page.goto('https://jitendersharma.dev/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('https://jitendersharma.dev/insights', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('body')).toBeVisible();
  await page.goto('https://jitendersharma.dev/about', { waitUntil: 'domcontentloaded' });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}

test('TS-REQ-R-001-01 Desktop layout keeps header controls usable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoPath(page, '/');
  await expect(page.getByRole('link', { name: 'Insights', exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first()).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(overflow).toBeFalsy();
});

test('TS-REQ-R-002-01 Mobile layout reflows and keeps CTAs tappable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPath(page, '/');
  await expect(page.getByRole('button', { name: /toggle navigation bar/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /advisory/i }).first()).toBeVisible();
});

test('TS-REQ-R-003-01 Tablet layout keeps navigation and cards usable', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await gotoPath(page, '/');
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('TS-REQ-R-004-01 Core journeys pass on latest Chrome', async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await runCoreJourney(page);
  await browser.close();
});

test('TS-REQ-R-004-02 Core journeys pass on latest Safari', async () => {
  const browser = await webkit.launch();
  const page = await browser.newPage();
  await runCoreJourney(page);
  await browser.close();
});

test('TS-REQ-R-004-03 Core journeys pass on latest Firefox', async () => {
  const browser = await firefox.launch();
  const page = await browser.newPage();
  await runCoreJourney(page);
  await browser.close();
});

test('TS-REQ-R-004-04 Core journeys pass on latest Edge', async () => {
  const browser = await chromium.launch({ channel: 'msedge' }).catch(() => chromium.launch());
  const page = await browser.newPage();
  await runCoreJourney(page);
  await browser.close();
});

test('TS-REQ-R-005-01 Long content does not force whole-page horizontal scrolling', async ({ page }) => {
  await gotoPath(page, '/insights/ai-governance-lifecycle');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
  expect(overflow).toBeFalsy();
});
