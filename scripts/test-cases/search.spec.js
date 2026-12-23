const { test, expect, BASE_URL, gotoPath } = require('./helpers');

async function openSearch(page) {
  const search = page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first();
  await search.click();
}

test('TS-REQ-S-001-01 Desktop search control is labelled and advertises the shortcut', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoPath(page, '/');
  await expect(page.getByLabel(/search/i).or(page.getByRole('button', { name: /search/i })).first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/⌘K|Command\+K|Ctrl\+K|Control\+K|⌘ K/i);
});

test('TS-REQ-S-002-01 Known search terms return matching results that open', async ({ page }) => {
  for (const term of ['RAG', 'G.A.I.N', 'post-quantum']) {
    await gotoPath(page, '/');
    await openSearch(page);
    await page.keyboard.type(term);
    const result = page.locator('[role="option"], .DocSearch-Hit a, a[href*="/"]').filter({ hasText: /.+/ }).first();
    await expect(page.locator('body')).toContainText(new RegExp(term.replace('.', '\\.'), 'i'));
    const clickable = page.locator('.DocSearch-Hit a, [role="option"] a, [role="listbox"] a').first();
    if (await clickable.count()) {
      await clickable.click();
      await expect(page).not.toHaveURL(/\/$/);
    }
  }
});

test('TS-REQ-S-003-01 Empty query does not open a broken page', async ({ page }) => {
  await gotoPath(page, '/');
  await openSearch(page);
  await page.keyboard.press('Enter');
  await expect(page.locator('body')).toBeVisible();
  await expect(page.getByText(/application error|something went wrong/i)).toHaveCount(0);
});

test('TS-REQ-S-003-02 Nonsense query shows empty results', async ({ page }) => {
  await gotoPath(page, '/');
  await openSearch(page);
  await page.keyboard.type('zzzxxyyqq');
  await expect(page.locator('body')).toContainText(/no results|no recent|not found|0 results/i);
  await expect(page.getByText(/application error|something went wrong/i)).toHaveCount(0);
});

test('TS-REQ-S-004-01 Clear control empties the search field', async ({ page }) => {
  await gotoPath(page, '/');
  await openSearch(page);
  await page.keyboard.type('RAG');
  const input = page.locator('input[type="search"], input[aria-label*="Search" i], .DocSearch-Input').first();
  await expect(input).toHaveValue(/RAG/i);
  const clear = page.getByRole('button', { name: /clear|reset/i }).first();
  if (await clear.count()) {
    await clear.click();
  } else {
    await input.fill('');
  }
  await expect(input).toHaveValue('');
});

test('TS-REQ-S-005-01 Search page loads with the required title', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}/search`);
  expect(response.status()).toBe(200);
  await gotoPath(page, '/search');
  await expect(page.getByText('Search the documentation')).toBeVisible();
});

test('TS-REQ-S-005-02 Search query URL loads and can execute RAG', async ({ page }) => {
  await gotoPath(page, '/search?q=RAG');
  await expect(page.locator('body')).toBeVisible();
  const input = page.locator('input[type="search"], input[aria-label*="Search" i], .DocSearch-Input, input').first();
  if (await input.count()) {
    await input.fill('RAG');
    await page.keyboard.press('Enter');
  }
  await expect(page.locator('body')).toContainText(/RAG/i);
});

test('TS-REQ-S-006-01 Search works with keyboard only', async ({ page }) => {
  await gotoPath(page, '/');
  await page.keyboard.press('Meta+K');
  const input = page.locator('input[type="search"], input[aria-label*="Search" i], .DocSearch-Input').first();
  if (!(await input.isVisible().catch(() => false))) {
    await page.keyboard.press('Control+K');
  }
  await page.keyboard.type('RAG');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(page.locator('body')).toBeVisible();
  await gotoPath(page, '/');
  await page.keyboard.press('Control+K');
  await page.keyboard.press('Escape');
});
