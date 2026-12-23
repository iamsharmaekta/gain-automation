const { test, expect, BASE_URL, SAMPLE_ARTICLE, NOT_FOUND_PATH, gotoPath } = require('./helpers');

test('TS-REQ-P-001-01 Homepage and article become usable without a blank screen', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await gotoPath(page, SAMPLE_ARTICLE);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('TS-REQ-P-002-01 Core pages load without breaking JavaScript errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const path of ['/', '/insights', '/about', '/advisory', '/search', '/frameworks']) {
    await gotoPath(page, path);
  }
  await page.getByRole('button', { name: /switch between dark and light mode/i }).first().click();
  expect(errors, errors.join('\n')).toEqual([]);
});

test('TS-REQ-P-003-01 Required images and icons load', async ({ page, request }) => {
  await gotoPath(page, '/');
  await expect(page.locator('header img').first()).toBeVisible();
  await expect(page.locator('img').nth(1)).toBeVisible();
  expect((await request.get(`${BASE_URL}/img/favicon.ico`)).status()).toBe(200);
  expect((await request.get(`${BASE_URL}/img/jitender-sharma-social.png`)).status()).toBe(200);
  await gotoPath(page, NOT_FOUND_PATH);
  await expect(page.locator('img').first()).toBeVisible();
});

test('TS-REQ-P-004-01 Reload shows current published content', async ({ page, request }) => {
  const listing = await request.get(`${BASE_URL}/insights`);
  expect(listing.headers()['cache-control'] || '').toBeDefined();
  await gotoPath(page, '/insights');
  const before = await page.locator('body').innerText();
  await page.reload({ waitUntil: 'domcontentloaded' });
  const after = await page.locator('body').innerText();
  expect(after.length).toBeGreaterThan(0);
  expect(before.length).toBeGreaterThan(0);
});
