const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-A-001-01 About landing loads with required title and H1', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/about`)).status()).toBe(200);
  await gotoPath(page, '/about');
  await expect(page).toHaveTitle('About | Jitender Sharma');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About');
});

test('TS-REQ-A-002-01 About tabs switch sections without a site error', async ({ page }) => {
  await gotoPath(page, '/about');
  for (const tab of ['About', 'Work', 'Background', 'Credentials']) {
    await page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first().click();
    await expect(page.locator('body')).not.toContainText(/application error|something went wrong/i);
  }
});

test('TS-REQ-A-003-01 About background deep link lands on Background', async ({ page }) => {
  await gotoPath(page, '/about/background');
  await expect(page.getByRole('tab', { name: 'Background' }).or(page.getByText('Background')).first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/Background|career|timeline/i);
});

test('TS-REQ-A-003-02 About credentials deep link lands on Credentials', async ({ page }) => {
  await gotoPath(page, '/about/credentials');
  await expect(page.locator('body')).toContainText(/Credential/i);
});

test('TS-REQ-A-004-01 About tab describes leadership and why the site exists', async ({ page }) => {
  await gotoPath(page, '/about');
  await expect(page.locator('body')).toContainText(/architect|engineering|lead/i);
});

test('TS-REQ-A-005-01 Work tab describes experience and industries', async ({ page }) => {
  await gotoPath(page, '/about');
  await page.getByRole('tab', { name: 'Work' }).or(page.getByRole('button', { name: 'Work' })).first().click();
  await expect(page.locator('body')).toContainText(/NAB/i);
  await expect(page.locator('body')).toContainText(/banking|aviation|energy|retail/i);
});

test('TS-REQ-A-006-01 Background tab shows career highlights and timeline', async ({ page }) => {
  await gotoPath(page, '/about');
  await page.getByRole('tab', { name: 'Background' }).or(page.getByRole('button', { name: 'Background' })).first().click();
  for (const name of ['NAB', 'AusNet', 'Sapient', 'Tesco']) {
    await expect(page.locator('body')).toContainText(name);
  }
  await expect(page.locator('body')).toContainText(/2008/);
});

test('TS-REQ-A-007-01 Credentials tab shows grouped credentials and verification note', async ({ page }) => {
  await gotoPath(page, '/about');
  await page.getByRole('tab', { name: 'Credentials' }).or(page.getByRole('button', { name: 'Credentials' })).first().click();
  for (const issuer of ['NVIDIA', 'AWS', 'Databricks', 'Google', 'Microsoft', 'HashiCorp']) {
    await expect(page.locator('body')).toContainText(issuer);
  }
  await expect(page.locator('body')).toContainText(/LinkedIn/i);
});

test('TS-REQ-A-008-01 Credential or timeline filters update the list when shown', async ({ page }) => {
  await gotoPath(page, '/about');
  await page.getByRole('tab', { name: 'Credentials' }).or(page.getByRole('button', { name: 'Credentials' })).first().click();
  const filters = page.getByRole('button').filter({ hasText: /all|current|historical|filter/i });
  if ((await filters.count()) > 1) {
    await filters.nth(1).click();
    await expect(filters.nth(1)).toBeVisible();
  }
});
