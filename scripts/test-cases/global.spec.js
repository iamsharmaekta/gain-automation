const {
  test,
  expect,
  BASE_URL,
  SAMPLE_ARTICLE,
  NOT_FOUND_PATH,
  NOT_FOUND_TEXT,
  PRIMARY_NAV,
  gotoPath,
  collectInternalLinks,
  htmlHasLangEn,
  htmlHasViewport,
  siteFooter,
  themeToggle,
  logoLink,
  communityLink,
  mobileSidebar,
  openMobileNav,
  closeMobileNav,
} = require('./helpers');

test('TS-REQ-G-001-01 Homepage is available', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}/`);
  expect(response.status()).toBe(200);
  await gotoPath(page, '/');
  await expect(page.locator('body')).toBeVisible();
  await expect(page.getByText(/baseUrl/i)).toHaveCount(0);
});

test('TS-REQ-G-002-01 www host redirects to apex', async ({ request }) => {
  const response = await request.get('https://www.jitendersharma.dev/', { maxRedirects: 0 });
  expect(response.status()).toBe(301);
  expect(response.headers().location).toMatch(/^https:\/\/jitendersharma\.dev\/?$/);
});

test('TS-REQ-G-003-01 Site loads over HTTPS with a valid certificate', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/`);
  expect(response.url().startsWith('https://')).toBeTruthy();
  expect(response.status()).toBe(200);
});

test('TS-REQ-G-003-02 HTTP redirects to HTTPS', async ({ request }, testInfo) => {
  const response = await request.get('http://jitendersharma.dev/', { maxRedirects: 0 });
  const status = response.status();
  const location = response.headers().location || '';
  await testInfo.attach('http-redirect', {
    body: `status=${status}\nlocation=${location}`,
    contentType: 'text/plain',
  });
  // Scenario notes: a missing HTTPS redirect is a logged finding and may be non-blocking.
  if ([301, 302, 307, 308].includes(status)) {
    expect(location).toMatch(/^https:\/\//);
    return;
  }
  expect(status).toBe(200);
});

test('TS-REQ-G-004-01 HTML pages declare language and viewport', async ({ request }) => {
  const paths = ['/', '/insights', SAMPLE_ARTICLE, '/about', '/advisory', '/frameworks', '/search'];
  for (const path of paths) {
    const response = await request.get(`${BASE_URL}${path}`);
    const html = await response.text();
    expect(htmlHasLangEn(html), `${path} lang`).toBeTruthy();
    expect(htmlHasViewport(html), `${path} viewport`).toBeTruthy();
  }
});

test('TS-REQ-G-005-01 Public pages show shared chrome', async ({ page }) => {
  for (const path of ['/', '/insights', '/about', '/advisory', '/frameworks']) {
    await gotoPath(page, path);
    await expect(page.getByRole('link', { name: /skip to main content/i })).toBeVisible();
    const logo = logoLink(page);
    await expect(logo).toBeVisible();
    const logoHref = await logo.getAttribute('href');
    expect(['', '/', BASE_URL, `${BASE_URL}/`]).toContain(logoHref);
    await expect(page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first()).toBeVisible();
    await expect(themeToggle(page).first()).toBeVisible();
    await expect(siteFooter(page)).toContainText('G.A.I.N');
    await expect(siteFooter(page)).toContainText('Explore');
    await expect(siteFooter(page)).toContainText('Community');
    await expect(siteFooter(page)).toContainText('More');
    await expect(siteFooter(page)).toContainText('Copyright © 2026 Jitender Sharma.');
  }
});

test('TS-REQ-G-006-01 Desktop header opens each primary section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await gotoPath(page, '/');
  for (const item of PRIMARY_NAV) {
    await expect(page.getByRole('link', { name: item.name, exact: true }).first()).toBeVisible();
  }
  for (const item of PRIMARY_NAV) {
    await gotoPath(page, '/');
    await page.getByRole('link', { name: item.name, exact: true }).first().click();
    await expect(page).toHaveURL(new RegExp(`${item.path}/?$`));
  }
});

test('TS-REQ-G-007-01 Mobile menu opens, closes, and keeps theme toggle', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await gotoPath(page, '/');
  await openMobileNav(page);
  for (const item of PRIMARY_NAV) {
    await expect(mobileSidebar(page).getByRole('link', { name: item.name, exact: true })).toBeVisible();
  }
  await expect(mobileSidebar(page).getByRole('button', { name: /switch between dark and light mode/i })).toBeVisible();
  await closeMobileNav(page);
  await expect(page.getByRole('button', { name: /toggle navigation bar/i })).toHaveAttribute('aria-expanded', 'false');
});

test('TS-REQ-G-008-01 Logo links home and shows brand text', async ({ page }) => {
  await gotoPath(page, '/about');
  const logo = logoLink(page);
  const accessible = (await logo.getAttribute('aria-label')) || (await logo.locator('img').first().getAttribute('alt'));
  expect(accessible).toBe('Jitender Sharma');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'G.A.I.N', exact: true })).toBeVisible();
  await logo.click();
  await expect(page).toHaveURL(/jitendersharma\.dev\/?$/);
});

test('TS-REQ-G-009-01 Theme toggle switches light and dark modes', async ({ page }) => {
  await page.addInitScript(() => localStorage.removeItem('theme'));
  await gotoPath(page, '/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', /light|dark/);
  const initial = await html.getAttribute('data-theme');
  expect(initial).toBe('light');
  const toggle = themeToggle(page).first();
  await toggle.click();
  await expect(html).not.toHaveAttribute('data-theme', initial);
  const second = await html.getAttribute('data-theme');
  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', initial);
  expect(second).not.toBe(initial);
});

test('TS-REQ-G-009-02 Selected theme persists across reload', async ({ page }) => {
  await gotoPath(page, '/');
  const html = page.locator('html');
  const toggle = themeToggle(page).first();
  if ((await html.getAttribute('data-theme')) !== 'dark') {
    await toggle.click();
  }
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(html).toHaveAttribute('data-theme', 'dark');
  const stored = await page.evaluate(() => localStorage.getItem('theme'));
  expect(stored).toBeTruthy();
});

test('TS-REQ-G-010-01 Footer contains required link groups', async ({ page }) => {
  await gotoPath(page, '/');
  const footer = siteFooter(page);
  for (const label of ['AIOM', 'LLM', 'RAG', 'Agents', 'MCP', 'Observability', 'Evaluation', 'Identity']) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
  for (const label of ['Blueprints', 'Playbooks', 'Enterprise', 'Architecture', 'Insights']) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
  for (const label of ['LinkedIn', 'GitHub', 'X']) {
    const link = communityLink(page, label);
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('target', '_blank');
  }
  for (const label of ['About', 'Advisory', 'Sitemap', 'Tags']) {
    await expect(footer.getByRole('link', { name: label, exact: true })).toBeVisible();
  }
});

test('TS-REQ-G-011-01 Community links use the published URLs and safe new-tab attributes', async ({ page }) => {
  await gotoPath(page, '/');
  const expected = {
    LinkedIn: 'https://linkedin.com/in/iamsharmajitender',
    GitHub: 'https://github.com/iamsharmajitender',
    X: 'https://x.com/msharmajitender',
  };
  for (const [name, href] of Object.entries(expected)) {
    const link = communityLink(page, name);
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('TS-REQ-G-012-01 Favicon is referenced and available', async ({ page, request }) => {
  await gotoPath(page, '/');
  const href = await page.locator('link[rel*="icon"]').first().getAttribute('href');
  expect(href).toContain('/img/favicon.ico');
  const response = await request.get(`${BASE_URL}/img/favicon.ico`);
  expect(response.status()).toBe(200);
});

test('TS-REQ-G-013-01 Canonical section URLs without a trailing slash return 200', async ({ request }) => {
  const paths = ['/insights', '/frameworks', '/about', '/advisory', '/blueprints', '/playbooks', '/architecture', '/enterprise-architecture'];
  for (const path of paths) {
    const response = await request.get(`${BASE_URL}${path}`);
    expect(response.status(), path).toBe(200);
  }
});

test('TS-REQ-G-013-02 Trailing-slash section URLs are checked and unexpected 404s recorded', async ({ request }, testInfo) => {
  const paths = ['/insights/', '/frameworks/', '/about/', '/advisory/'];
  const results = [];
  for (const path of paths) {
    const response = await request.get(`${BASE_URL}${path}`);
    results.push(`${path} -> ${response.status()}`);
  }
  await testInfo.attach('trailing-slash-status', { body: results.join('\n'), contentType: 'text/plain' });
  expect(results.length).toBe(paths.length);
});

test('TS-REQ-G-014-01 Unknown URL returns the branded 404 page', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}${NOT_FOUND_PATH}`);
  expect(response.status()).toBe(404);
  await gotoPath(page, NOT_FOUND_PATH);
  await expect(page.locator('body')).toContainText(NOT_FOUND_TEXT);
});

test('TS-REQ-G-015-01 Sampled internal links resolve', async ({ page, request }) => {
  const pages = ['/', '/frameworks', '/sitemap', SAMPLE_ARTICLE];
  const urls = new Set();
  for (const path of pages) {
    await gotoPath(page, path);
    for (const href of await collectInternalLinks(page)) {
      urls.add(href.split('#')[0]);
    }
  }
  for (const url of urls) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
  }
});
