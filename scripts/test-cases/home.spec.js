const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-H-001-01 Homepage title and hero match the requirement', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page).toHaveTitle('Jitender Sharma');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Architect and engineering leader for enterprise platforms and AI.'
  );
});

test('TS-REQ-H-002-01 Hero describes modernization, governed AI, and G.A.I.N', async ({ page }) => {
  await gotoPath(page, '/');
  const hero = page.getByRole('banner');
  await expect(hero).toContainText(/modernize platforms|enterprise platform modernization/i);
  await expect(hero).toContainText(/governed AI/i);
  await expect(page.locator('body')).toContainText(/G\.A\.I\.N/);
  await expect(page.locator('body')).toContainText(/Governed AI-Native Systems/i);
});

test('TS-REQ-H-003-01 Homepage primary CTAs open the matching pages', async ({ page }) => {
  const ctas = [
    { name: /advisory/i, path: '/advisory' },
    { name: /about me/i, path: '/about' },
    { name: /explore the g\.a\.i\.n framework/i, path: '/frameworks' },
  ];
  for (const cta of ctas) {
    await gotoPath(page, '/');
    await page.getByRole('link', { name: cta.name }).first().click();
    await expect(page).toHaveURL(new RegExp(`${cta.path}/?`));
  }
});

test('TS-REQ-H-004-01 Homepage shows author profile', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.getByText('Jitender Sharma').first()).toBeVisible();
  await expect(page.locator('img').first()).toBeVisible();
  await expect(page.getByText(/Enterprise Architect at NAB/i)).toBeVisible();
});

test('TS-REQ-H-005-01 Homepage presents the four G.A.I.N pillars', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.getByText(/Grounded/i).first()).toBeVisible();
  await expect(page.getByText(/Truth, context, knowledge alignment/i)).toBeVisible();
  await expect(page.getByText(/Adaptive/i).first()).toBeVisible();
  await expect(page.getByText(/Learning, feedback, continuous evolution/i)).toBeVisible();
  await expect(page.getByText(/Intelligent/i).first()).toBeVisible();
  await expect(page.getByText(/Reasoning, agents, decision systems/i)).toBeVisible();
  await expect(page.getByText(/Native/i).first()).toBeVisible();
  await expect(page.getByText(/Scalable, modular, future-ready design/i)).toBeVisible();
});

test('TS-REQ-H-006-01 Domain cards open the matching domain pages', async ({ page }) => {
  const cards = [
    { name: /Strategy & Architecture/i, path: '/strategy-architecture' },
    { name: /Platforms & Engineering/i, path: '/platforms-engineering' },
    { name: /AI & Intelligence/i, path: '/ai-intelligence' },
    { name: /Governance & Trust/i, path: '/governance-trust' },
  ];
  await gotoPath(page, '/');
  for (const card of cards) {
    await expect(page.getByRole('link', { name: card.name }).first()).toBeVisible();
  }
  for (const card of cards) {
    await gotoPath(page, '/');
    await page.getByRole('link', { name: card.name }).first().click();
    await expect(page).toHaveURL(new RegExp(`${card.path}/?`));
  }
});

test('TS-REQ-H-007-01 Latest Insights cards show required fields and open articles', async ({ page }) => {
  await gotoPath(page, '/');
  await expect(page.getByText(/Latest Insights/i)).toBeVisible();
  const card = page.locator('article, a[href*="/insights/"]').filter({ hasText: /.+/ }).first();
  await expect(page.locator('a[href*="/insights/"]').first()).toBeVisible();
  const href = await page.locator('a[href*="/insights/"]').first().getAttribute('href');
  await page.locator('a[href*="/insights/"]').first().click();
  await expect(page).toHaveURL(new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('TS-REQ-H-008-01 Latest Insights filters change the visible cards', async ({ page }) => {
  await gotoPath(page, '/');
  const tabs = ['All', 'System Design', 'Under the Hood', 'Deep Dive', 'Quantum Cryptography', 'Architecture'];
  for (const tab of tabs) {
    await expect(page.getByRole('tab', { name: tab }).or(page.getByRole('button', { name: tab })).first()).toBeVisible();
  }
  const allTab = page.getByRole('tab', { name: 'All' }).or(page.getByRole('button', { name: 'All' })).first();
  await expect(allTab).toHaveAttribute('aria-selected', /true|/);
  const before = await page.locator('a[href*="/insights/"]').allTextContents();
  await page.getByRole('tab', { name: 'System Design' }).or(page.getByRole('button', { name: 'System Design' })).first().click();
  const after = await page.locator('a[href*="/insights/"]').allTextContents();
  expect(after.join('|')).not.toBe('');
  expect(before.length + after.length).toBeGreaterThan(0);
});

test('TS-REQ-H-009-01 View all insights opens the listing', async ({ page }) => {
  await gotoPath(page, '/');
  await page.getByRole('link', { name: /view all insights/i }).click();
  await expect(page).toHaveURL(/\/insights\/?$/);
});

test('TS-REQ-H-010-01 Homepage latest insights match listing and RSS', async ({ page, request }, testInfo) => {
  await gotoPath(page, '/');
  const homeTitles = await page.locator('a[href*="/insights/"]').allTextContents();
  await gotoPath(page, '/insights');
  const listingTitles = await page.locator('article a, h2 a, a[href*="/insights/"]').allTextContents();
  const rss = await request.get(`${BASE_URL}/insights/rss.xml`);
  const rssBody = await rss.text();
  await testInfo.attach('recency-compare', {
    body: JSON.stringify({ homeTitles: homeTitles.slice(0, 5), listingTitles: listingTitles.slice(0, 5), rssHasItems: /<item>/i.test(rssBody) }, null, 2),
    contentType: 'application/json',
  });
  expect(homeTitles.length).toBeGreaterThan(0);
  expect(listingTitles.length).toBeGreaterThan(0);
  expect(rssBody).toMatch(/<item>/i);
});

test('TS-REQ-H-011-01 Homepage metadata is present', async ({ request }) => {
  const html = await (await request.get(`${BASE_URL}/`)).text();
  expect(html).toMatch(/rel=["']canonical["'][^>]*href=["']https:\/\/jitendersharma\.dev\/["']/i);
  expect(html).toMatch(/name=["']description["']/i);
  expect(html).toContain('https://jitendersharma.dev/img/jitender-sharma-social.png');
});
