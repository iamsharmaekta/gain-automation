const { test, expect, NOT_FOUND_PATH, NOT_FOUND_TEXT, gotoPath, themeToggle, mobileSidebar, openMobileNav } = require('./helpers');

test('TS-J1-01 Discover and read an insight', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.locator('a[href*="/insights/"]').first().click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Insights', exact: true }).first().click();
  await expect(page).toHaveURL(/\/insights/);
});

test('TS-J2-01 Explore the handbook', async ({ page }) => {
  await gotoPath(page, '/');
  await page.getByRole('link', { name: 'G.A.I.N', exact: true }).first().click();
  await expect(page).toHaveURL(/\/frameworks/);
  await gotoPath(page, '/frameworks/gain-aiom');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await gotoPath(page, '/blueprints');
  await gotoPath(page, '/playbooks');
  await gotoPath(page, '/enterprise-architecture');
  await expect(page.locator('body')).toBeVisible();
});

test('TS-J3-01 Evaluate the author', async ({ page }) => {
  await gotoPath(page, '/about');
  for (const tab of ['Work', 'Background', 'Credentials']) {
    await page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first().click();
    await expect(page.locator('body')).toBeVisible();
  }
});

test('TS-J4-01 Seek advisory contact', async ({ page }) => {
  await gotoPath(page, '/advisory');
  for (const tab of ['Case Studies', 'Engagement', 'Contact']) {
    await page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first().click();
  }
  await expect(page.locator('a[href="mailto:jitender.sharma@outlook.com"]')).toBeVisible();
  await expect(page.getByRole('link', { name: /linkedin/i }).first()).toBeVisible();
});

test('TS-J5-01 Find content with search', async ({ page }) => {
  await gotoPath(page, '/');
  await page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first().click();
  await page.keyboard.type('RAG');
  await expect(page.locator('body')).toContainText(/RAG/i);
});

test('TS-J6-01 Recover from a bad link', async ({ page }) => {
  await gotoPath(page, NOT_FOUND_PATH);
  await expect(page.locator('body')).toContainText(NOT_FOUND_TEXT);
  await page.getByRole('link', { name: /take me home/i }).click();
  await expect(page).toHaveURL(/jitendersharma\.dev\/?$/);
});

test('TS-J7-01 Mobile visit', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPath(page, '/');
  await openMobileNav(page);
  await mobileSidebar(page).getByRole('link', { name: 'Insights', exact: true }).click();
  await page.locator('a[href*="/insights/"]').first().click();
  await openMobileNav(page);
  await mobileSidebar(page).getByRole('button', { name: /switch between dark and light mode/i }).click();
  await gotoPath(page, '/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
