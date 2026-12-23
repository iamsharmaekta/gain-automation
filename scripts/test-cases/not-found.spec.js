const { test, expect, BASE_URL, NOT_FOUND_PATH, NOT_FOUND_TEXT, gotoPath, siteNav, siteFooter } = require('./helpers');

test('TS-REQ-N-001-01 Unknown URLs return HTTP 404', async ({ request }) => {
  const response = await request.get(`${BASE_URL}${NOT_FOUND_PATH}`);
  expect(response.status()).toBe(404);
});

test('TS-REQ-N-002-01 404 page keeps chrome and recovery actions', async ({ page }) => {
  await gotoPath(page, NOT_FOUND_PATH);
  await expect(siteNav(page)).toBeVisible();
  await expect(siteFooter(page)).toBeVisible();
  await expect(page.locator('body')).toContainText(NOT_FOUND_TEXT);
  await page.getByRole('link', { name: /take me home/i }).click();
  await expect(page).toHaveURL(/jitendersharma\.dev\/?$/);
  await gotoPath(page, NOT_FOUND_PATH);
  await page.getByRole('link', { name: /read insights instead/i }).click();
  await expect(page).toHaveURL(/\/insights\/?$/);
});

test('TS-REQ-N-003-01 404 document title identifies not found', async ({ page }) => {
  await gotoPath(page, NOT_FOUND_PATH);
  await expect(page).toHaveTitle(/not found/i);
});
