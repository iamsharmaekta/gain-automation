const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-C-001-01 Pages do not load mixed active content', async ({ page }) => {
  const mixed = [];
  page.on('request', (request) => {
    if (request.url().startsWith('http://')) {
      mixed.push(request.url());
    }
  });
  for (const path of ['/', '/insights', '/about', '/advisory']) {
    await gotoPath(page, path);
  }
  expect(mixed).toEqual([]);
});

test('TS-REQ-C-002-01 New-tab external links include noopener', async ({ page }) => {
  await gotoPath(page, '/');
  const links = page.locator('a[target="_blank"]');
  const count = await links.count();
  for (let i = 0; i < count; i += 1) {
    await expect(links.nth(i)).toHaveAttribute('rel', /noopener/);
  }
});

test('TS-REQ-C-003-01 Public assets do not expose secrets', async ({ request }) => {
  const html = await (await request.get(`${BASE_URL}/`)).text();
  expect(html).not.toMatch(/BEGIN (RSA |OPENSSH )?PRIVATE KEY/);
  expect(html).not.toMatch(/api[_-]?key\s*[:=]\s*['"][A-Za-z0-9]{16,}/i);
});

test('TS-REQ-C-004-01 Advisory contact uses email and LinkedIn only', async ({ page }) => {
  await gotoPath(page, '/advisory?tab=contact');
  await expect(page.locator('form')).toHaveCount(0);
  await expect(page.locator('a[href="mailto:jitender.sharma@outlook.com"]')).toBeVisible();
  await expect(page.getByRole('link', { name: /linkedin/i }).first()).toBeVisible();
});

test('TS-REQ-C-005-01 Security headers on HTML responses are recorded', async ({ request }, testInfo) => {
  const response = await request.get(`${BASE_URL}/`);
  const headers = response.headers();
  const recorded = {
    hsts: headers['strict-transport-security'] || null,
    csp: headers['content-security-policy'] || null,
    frame: headers['x-frame-options'] || headers['content-security-policy'] || null,
    nosniff: headers['x-content-type-options'] || null,
    referrer: headers['referrer-policy'] || null,
  };
  await testInfo.attach('security-headers', { body: JSON.stringify(recorded, null, 2), contentType: 'application/json' });
  expect(response.status()).toBe(200);
});
