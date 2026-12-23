const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-D-001-01 Advisory landing loads with required title and H1', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/advisory`)).status()).toBe(200);
  await gotoPath(page, '/advisory');
  await expect(page).toHaveTitle('Advisory | Jitender Sharma');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Advisory');
});

test('TS-REQ-D-002-01 Advisory tabs expose the five sections', async ({ page }) => {
  await gotoPath(page, '/advisory');
  for (const tab of ['Services', 'Approach', 'Case Studies', 'Engagement', 'Contact']) {
    await expect(page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first()).toBeVisible();
    await page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first().click();
  }
});

test('TS-REQ-D-003-01 Advisory contact deep link opens Contact', async ({ page }) => {
  await gotoPath(page, '/advisory/contact');
  await expect(page.locator('body')).toContainText(/Contact|Melbourne|outlook/i);
});

test('TS-REQ-D-004-01 Services tab describes advisory offers', async ({ page }) => {
  await gotoPath(page, '/advisory');
  await page.getByRole('tab', { name: 'Services' }).or(page.getByRole('button', { name: 'Services' })).first().click();
  await expect(page.locator('body')).toContainText(/modernization|governance|governed AI|system design/i);
});

test('TS-REQ-D-005-01 Case Studies lists representative outcomes', async ({ page }) => {
  await gotoPath(page, '/advisory');
  await page.getByRole('tab', { name: 'Case Studies' }).or(page.getByRole('button', { name: 'Case Studies' })).first().click();
  await expect(page.locator('body')).toContainText(/Emirates|mortgage|notification|cloud/i);
});

test('TS-REQ-D-006-01 Engagement tab lists engagement models', async ({ page }) => {
  await gotoPath(page, '/advisory');
  await page.getByRole('tab', { name: 'Engagement' }).or(page.getByRole('button', { name: 'Engagement' })).first().click();
  await expect(page.locator('body')).toContainText(/architecture review|workshop|fractional|design authority/i);
});

test('TS-REQ-D-007-01 Contact tab shows location, email, and LinkedIn', async ({ page }) => {
  await gotoPath(page, '/advisory');
  await page.getByRole('tab', { name: 'Contact' }).or(page.getByRole('button', { name: 'Contact' })).first().click();
  await expect(page.locator('body')).toContainText(/Melbourne/i);
  await expect(page.locator('a[href="mailto:jitender.sharma@outlook.com"]')).toBeVisible();
  await expect(page.getByRole('link', { name: /linkedin/i }).first()).toBeVisible();
});

test('TS-REQ-D-008-01 Contact email uses the published mailto address', async ({ page }) => {
  await gotoPath(page, '/advisory?tab=contact');
  await expect(page.locator('a[href="mailto:jitender.sharma@outlook.com"]')).toHaveAttribute(
    'href',
    'mailto:jitender.sharma@outlook.com'
  );
});
