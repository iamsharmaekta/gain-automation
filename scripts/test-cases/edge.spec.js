const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-Z-001-01 Invalid insight slug shows the 404 page', async ({ page, request }) => {
  const path = '/insights/this-insight-should-not-exist-404';
  expect((await request.get(`${BASE_URL}${path}`)).status()).toBe(404);
  await gotoPath(page, path);
  await expect(page.locator('body')).toContainText(/not found|could not be found/i);
});

test('TS-REQ-Z-002-01 Invalid tag slug shows the 404 page', async ({ page, request }) => {
  const path = '/insights/tags/this-tag-should-not-exist-404';
  expect((await request.get(`${BASE_URL}${path}`)).status()).toBe(404);
  await gotoPath(page, path);
  await expect(page.locator('body')).toContainText(/not found|could not be found/i);
});

test('TS-REQ-Z-003-01 Insights page beyond the last page is handled safely', async ({ page, request }) => {
  const path = '/insights/page/999';
  const response = await request.get(`${BASE_URL}${path}`);
  expect([200, 404]).toContain(response.status());
  await gotoPath(page, path);
  await expect(page.locator('body')).toBeVisible();
  await expect(page.getByText(/application error|something went wrong/i)).toHaveCount(0);
});

test('TS-REQ-Z-004-01 Direct load of advisory contact query selects Contact', async ({ page }) => {
  await gotoPath(page, '/advisory?tab=contact');
  await expect(page.locator('body')).toContainText(/Melbourne|outlook|Contact/i);
});

test('TS-REQ-Z-005-01 Direct load of about credentials query selects Credentials', async ({ page }) => {
  await gotoPath(page, '/about?tab=credentials');
  await expect(page.locator('body')).toContainText(/Credential|NVIDIA|AWS/i);
});

test('TS-REQ-Z-006-01 Back and forward restore page and tab', async ({ page }) => {
  await gotoPath(page, '/about');
  await page.getByRole('tab', { name: 'Background' }).or(page.getByRole('button', { name: 'Background' })).first().click();
  await gotoPath(page, '/advisory');
  await page.goBack();
  await expect(page).toHaveURL(/\/about/);
  await page.goForward();
  await expect(page).toHaveURL(/\/advisory/);
});

test('TS-REQ-Z-007-01 Refresh on a handbook child page keeps the same article', async ({ page }) => {
  await gotoPath(page, '/frameworks/gain-aiom');
  const heading = await page.getByRole('heading', { level: 1 }).innerText();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/frameworks\/gain-aiom/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
});

test('TS-REQ-Z-008-01 Search with special characters does not crash', async ({ page }) => {
  await gotoPath(page, '/');
  await page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first().click();
  await page.keyboard.type('RAG<script>alert(1)</script>');
  await expect(page.locator('body')).toBeVisible();
  await expect(page.getByText(/application error|something went wrong/i)).toHaveCount(0);
});

test('TS-REQ-Z-009-01 Theme selection survives navigation', async ({ page }) => {
  await gotoPath(page, '/');
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: /theme|dark|light|switch/i }).first();
  if ((await html.getAttribute('data-theme')) !== 'dark') {
    await toggle.click();
  }
  await gotoPath(page, '/insights');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await gotoPath(page, '/about');
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('TS-REQ-Z-010-01 Community links leave the original tab in place', async ({ page, context }) => {
  await gotoPath(page, '/');
  const [popup] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('footer').getByRole('link', { name: 'LinkedIn', exact: true }).click(),
  ]);
  await expect(page).toHaveURL(/jitendersharma\.dev/);
  await popup.close();
});
