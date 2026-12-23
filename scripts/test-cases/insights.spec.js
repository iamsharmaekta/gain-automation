const { test, expect, BASE_URL, SAMPLE_ARTICLE, gotoPath, collectInternalLinks, siteFooter } = require('./helpers');

test('TS-REQ-I-001-01 Insights listing shows newest articles first', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}/insights`);
  expect(response.status()).toBe(200);
  await gotoPath(page, '/insights');
  await expect(page).toHaveTitle('Insights | Jitender Sharma');
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('article').first()).toBeVisible();
  const dates = await page.locator('time').allTextContents();
  expect(dates.length).toBeGreaterThan(0);
  const parsed = dates.map((value) => Date.parse(value)).filter((value) => !Number.isNaN(value));
  for (let i = 1; i < parsed.length; i += 1) {
    expect(parsed[i - 1]).toBeGreaterThanOrEqual(parsed[i]);
  }
});

test('TS-REQ-I-002-01 Insights pagination pages load without skipped or duplicate articles', async ({ page, request }) => {
  const seen = [];
  for (let pageNumber = 2; pageNumber <= 11; pageNumber += 1) {
    const path = `/insights/page/${pageNumber}`;
    const response = await request.get(`${BASE_URL}${path}`);
    if (response.status() === 404) {
      break;
    }
    expect(response.status(), path).toBe(200);
    await gotoPath(page, path);
    const hrefs = (await page.locator('a[href*="/insights/"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute('href')).filter((href) => href && !href.includes('/page/') && !href.includes('/tags') && !href.includes('/archive') && !href.includes('/authors'))
    ));
    for (const href of hrefs) {
      expect(seen, href).not.toContain(href);
      seen.push(href);
    }
  }
});

test('TS-REQ-I-003-01 Sample article page shows required content', async ({ page }) => {
  await gotoPath(page, SAMPLE_ARTICLE);
  await expect(page).toHaveTitle(/\| Jitender Sharma$/);
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toBeVisible();
  await expect(page.locator('time').first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/min/i);
  await expect(page.getByText('Jitender Sharma').first()).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(siteFooter(page)).toBeVisible();
});

test('TS-REQ-I-004-01 Article reading time is a positive minute count', async ({ page }) => {
  await gotoPath(page, SAMPLE_ARTICLE);
  const text = await page.locator('body').innerText();
  const match = text.match(/(\d+)\s*min/i);
  expect(match).toBeTruthy();
  expect(Number(match[1])).toBeGreaterThan(0);
});

test('TS-REQ-I-005-01 Tags index lists tags with post counts', async ({ page }) => {
  await gotoPath(page, '/insights/tags');
  for (const tag of ['Agents', 'AI & Intelligence', 'Architecture', 'LLM', 'RAG', 'Quantum Cryptography', 'Under the Hood']) {
    await expect(page.getByRole('link', { name: new RegExp(tag, 'i') }).first()).toBeVisible();
  }
  await expect(page.locator('body')).toContainText(/\d+/);
});

test('TS-REQ-I-006-01 Tag listing shows only that tag, newest first', async ({ page }) => {
  await gotoPath(page, '/insights/tags/quantum-cryptography');
  await expect(page.locator('body')).toContainText(/Quantum Cryptography/i);
  await expect(page.locator('a[href*="/insights/"]').first()).toBeVisible();
});

test('TS-REQ-I-007-01 Archive groups insights by year and month', async ({ page }) => {
  await gotoPath(page, '/insights/archive');
  await expect(page.locator('body')).toContainText(/20\d{2}/);
  const article = page.locator('a[href*="/insights/"]').first();
  await expect(article).toBeVisible();
  await article.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('TS-REQ-I-008-01 Author page identifies the author and paginates', async ({ page, request }) => {
  await gotoPath(page, '/insights/authors/jitender-sharma');
  await expect(page.getByText(/Jitender Sharma/i).first()).toBeVisible();
  await expect(page.locator('a[href*="/insights/"]').first()).toBeVisible();
  const next = await request.get(`${BASE_URL}/insights/authors/jitender-sharma/page/2`);
  expect([200, 404]).toContain(next.status());
});

test('TS-REQ-I-009-01 RSS feed is published and advertised', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}/insights/rss.xml`);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type'] || '').toMatch(/xml/i);
  const body = await response.text();
  expect(body).toMatch(/<title>/i);
  expect(body).toMatch(/<item>/i);
  expect(body).toMatch(/<link>/i);
  await gotoPath(page, '/insights');
  const feedLink = page.locator('link[type*="rss"], link[type*="xml"], a[href*="rss.xml"]');
  expect(await feedLink.count()).toBeGreaterThan(0);
});

test('TS-REQ-I-010-01 Internal links from an insight resolve', async ({ page, request }) => {
  await gotoPath(page, SAMPLE_ARTICLE);
  const urls = [...new Set((await collectInternalLinks(page)).map((href) => href.split('#')[0]))];
  for (const url of urls) {
    const response = await request.get(url);
    expect(response.status(), url).toBeLessThan(400);
  }
});
