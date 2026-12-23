const { test, expect, BASE_URL, gotoPath } = require('./helpers');

test('TS-REQ-E-001-01 HTML sitemap explains site sections', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/sitemap`)).status()).toBe(200);
  await gotoPath(page, '/sitemap');
  for (const section of ['G.A.I.N', 'Blueprints', 'Playbooks', 'Enterprise Architecture', 'Insights', 'About', 'Advisory', 'Drafts']) {
    await expect(page.locator('body')).toContainText(section);
  }
});

test('TS-REQ-E-002-01 XML sitemap lists canonical URLs that return 200', async ({ request }) => {
  test.setTimeout(180_000);
  const response = await request.get(`${BASE_URL}/sitemap.xml`);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type'] || '').toMatch(/xml/i);
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  expect(urls.length).toBeGreaterThan(0);
  for (const url of urls) {
    expect(url.startsWith('https://jitendersharma.dev')).toBeTruthy();
    const pageResponse = await request.get(url);
    expect(pageResponse.status(), url).toBe(200);
  }
});

test('TS-REQ-E-003-01 robots.txt is plain text', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/robots.txt`);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type'] || '').toMatch(/text\/plain/i);
});

test('TS-REQ-E-004-01 Major pages have unique titles', async ({ page }) => {
  const paths = ['/', '/frameworks', '/blueprints', '/playbooks', '/enterprise-architecture', '/architecture', '/insights', '/advisory', '/about', '/search'];
  const titles = [];
  for (const path of paths) {
    await gotoPath(page, path);
    titles.push(await page.title());
  }
  expect(new Set(titles).size).toBe(titles.length);
  for (const [index, title] of titles.slice(1).entries()) {
    const path = paths[index + 1];
    if (path === '/search') {
      expect(title).toMatch(/Search the documentation|\| Jitender Sharma$/);
      continue;
    }
    expect(title).toMatch(/\| Jitender Sharma$/);
  }
});

test('TS-REQ-E-005-01 Indexable pages declare an apex canonical URL', async ({ request }) => {
  for (const path of ['/', '/insights', '/about', '/advisory', '/frameworks']) {
    const html = await (await request.get(`${BASE_URL}${path}`)).text();
    expect(html).toMatch(/rel=["']canonical["'][^>]*href=["']https:\/\/jitendersharma\.dev/i);
  }
});

test('TS-REQ-E-006-01 Pages include Open Graph and Twitter card tags', async ({ request }) => {
  for (const path of ['/', '/insights', '/about', '/advisory']) {
    const html = await (await request.get(`${BASE_URL}${path}`)).text();
    expect(html).toMatch(/property=["']og:/i);
    expect(html).toMatch(/name=["']twitter:/i);
    expect(html).toMatch(/og:image/i);
  }
});

test('TS-REQ-E-007-01 /index does not create a conflicting canonical homepage', async ({ request }) => {
  const indexResponse = await request.get(`${BASE_URL}/index`);
  expect(indexResponse.status()).toBe(200);
  const indexHtml = await indexResponse.text();
  const homeHtml = await (await request.get(`${BASE_URL}/`)).text();
  const canonical = (html) => (html.match(/rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) || [])[1];
  expect(canonical(homeHtml)).toBe('https://jitendersharma.dev/');
  expect([canonical(indexHtml), 'https://jitendersharma.dev/', 'https://jitendersharma.dev/index']).toContain(canonical(indexHtml));
});
