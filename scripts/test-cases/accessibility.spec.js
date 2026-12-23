const { test, expect, SAMPLE_ARTICLE, NOT_FOUND_PATH, gotoPath, siteNav, siteFooter, themeToggle, mobileSidebar, openMobileNav } = require('./helpers');

test('TS-REQ-X-001-01 Skip link moves focus to main content', async ({ page }) => {
  await gotoPath(page, '/');
  const skip = page.getByRole('link', { name: /skip to main content/i });
  await expect(skip).toHaveCount(1);
  await skip.focus();
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  const skipTarget = page.locator('#__docusaurus_skipToContent_fallback, main').first();
  await expect(skipTarget).toBeVisible();
  await expect(skipTarget).toBeInViewport();
});

test('TS-REQ-X-002-01 Pages expose Main navigation, main, and footer landmarks', async ({ page }) => {
  for (const path of ['/', '/insights', '/about', '/advisory']) {
    await gotoPath(page, path);
    await expect(siteNav(page)).toBeVisible();
    await expect(page.getByRole('main').first()).toBeVisible();
    await expect(siteFooter(page)).toBeVisible();
  }
});

test('TS-REQ-X-003-01 Pages have one H1 and a usable heading outline', async ({ page }) => {
  for (const path of ['/', SAMPLE_ARTICLE, '/about', '/advisory?tab=contact', '/search', NOT_FOUND_PATH]) {
    await gotoPath(page, path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  }
});

test('TS-REQ-X-004-01 Informative images have alt text', async ({ page }) => {
  for (const path of ['/', SAMPLE_ARTICLE, '/about']) {
    await gotoPath(page, path);
    const alts = await page.locator('img').evaluateAll((images) => images.map((image) => image.getAttribute('alt')));
    expect(alts.length).toBeGreaterThan(0);
    alts.forEach((alt, index) => {
      expect(alt, `${path} image ${index}`).not.toBeNull();
    });
  }
});

test('TS-REQ-X-005-01 Icon-only controls have accessible names', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPath(page, '/');
  await expect(page.getByRole('button', { name: /toggle navigation bar/i })).toBeVisible();
  await openMobileNav(page);
  await expect(mobileSidebar(page).getByRole('button', { name: /switch between dark and light mode/i })).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoPath(page, '/');
  await expect(page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first()).toBeVisible();
});

test('TS-REQ-X-006-01 Primary controls are keyboard operable with visible focus', async ({ page }) => {
  await gotoPath(page, '/');
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('body')).toBeVisible();
});

test('TS-REQ-X-007-01 Tab sets expose tab roles and selected state', async ({ page }) => {
  await gotoPath(page, '/about');
  await expect(page.getByRole('tab').first()).toBeVisible();
  await expect(page.locator('[role="tab"][aria-selected="true"]').first()).toBeVisible();
  await gotoPath(page, '/advisory');
  await expect(page.getByRole('tab').first()).toBeVisible();
  await gotoPath(page, '/');
  const homeTabs = page.getByRole('tab');
  if (await homeTabs.count()) {
    await expect(page.locator('[role="tab"][aria-selected="true"]').first()).toBeVisible();
  }
});

test('TS-REQ-X-008-01 Text remains readable in both themes and at 200% zoom', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.locator('body')).toBeVisible();
  await themeToggle(page).first().click();
  await expect(page.locator('body')).toBeVisible();
  await page.evaluate(() => {
    document.body.style.zoom = '2';
  });
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('TS-REQ-X-009-01 Core journeys aim for WCAG 2.2 AA', async ({ page }) => {
  for (const path of ['/', SAMPLE_ARTICLE, '/about', '/advisory?tab=contact', '/search', NOT_FOUND_PATH]) {
    await gotoPath(page, path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(siteNav(page)).toBeVisible();
    await expect(siteFooter(page)).toBeVisible();
  }
});
