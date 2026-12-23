const { test, expect, BASE_URL, gotoPath, siteNav, siteFooter, themeToggle } = require('./helpers');

const GAIN_CHILDREN = [
  '/frameworks/gain-aiom',
  '/frameworks/gain-governance',
  '/frameworks/gain-llm',
  '/frameworks/gain-rag',
  '/frameworks/gain-agents',
  '/frameworks/gain-mcp',
  '/frameworks/gain-observability',
  '/frameworks/gain-evaluation',
  '/frameworks/gain-identity',
  '/frameworks/gain-prompt',
];

test('TS-REQ-F-001-01 G.A.I.N overview page presents the framework', async ({ page, request }) => {
  const response = await request.get(`${BASE_URL}/frameworks`);
  expect(response.status()).toBe(200);
  await gotoPath(page, '/frameworks');
  await expect(page).toHaveTitle(/G\.A\.I\.N/);
  await expect(page.locator('body')).toContainText(/Governed AI-Native Systems/i);
  await expect(page.locator('body')).toContainText(/AIOM/i);
  await expect(page.locator('body')).toContainText(/Governance/i);
});

test('TS-REQ-F-002-01 G.A.I.N child pages load with unique H1 and in-section navigation', async ({ page, request }) => {
  const headings = [];
  for (const path of GAIN_CHILDREN) {
    const response = await request.get(`${BASE_URL}${path}`);
    expect(response.status(), path).toBe(200);
    await gotoPath(page, path);
    const h1 = await page.getByRole('heading', { level: 1 }).innerText();
    headings.push(h1);
    await expect(page.locator('nav, aside, .menu').first()).toBeVisible();
  }
  expect(new Set(headings).size).toBe(headings.length);
});

test('TS-REQ-F-003-01 In-page heading links scroll to the section', async ({ page }) => {
  await gotoPath(page, '/frameworks/gain-aiom');
  const toc = page.getByRole('link', { name: /Direct link to/i }).first();
  await expect(toc).toBeAttached();
  const href = await toc.getAttribute('href');
  await toc.click({ force: true });
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  const targetId = href.replace('#', '');
  await expect(page.locator(`#${targetId}`)).toBeVisible();
});

test('TS-REQ-F-004-01 Blueprints overview lists capability blueprints', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/blueprints`)).status()).toBe(200);
  await gotoPath(page, '/blueprints');
  for (const name of ['Evaluation', 'Agents', 'LLM', 'Governance', 'Observability', 'RAG', 'MCP']) {
    await expect(page.locator('body')).toContainText(name);
  }
});

test('TS-REQ-F-005-01 Playbooks overview lists playbook groups', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/playbooks`)).status()).toBe(200);
  await gotoPath(page, '/playbooks');
  for (const name of ['Evaluation', 'Agents', 'LLM', 'Governance', 'RAG', 'MCP', 'Observability']) {
    await expect(page.locator('body')).toContainText(name);
  }
});

test('TS-REQ-F-006-01 Enterprise Architecture overview presents required sections', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/enterprise-architecture`)).status()).toBe(200);
  await gotoPath(page, '/enterprise-architecture');
  await expect(page.locator('body')).toContainText(/lifecycle/i);
  await expect(page.locator('a[href*="enterprise-architecture"]').first()).toBeVisible();
});

test('TS-REQ-F-007-01 Architecture gallery lists published notes', async ({ page, request }) => {
  expect((await request.get(`${BASE_URL}/architecture`)).status()).toBe(200);
  await gotoPath(page, '/architecture');
  await expect(page.locator('body')).toContainText(/agentic RAG|RAG/i);
  await expect(page.locator('body')).toContainText(/Bedrock/i);
  await expect(page.locator('body')).toContainText(/PDF/i);
});

test('TS-REQ-F-008-01 Domain pages load and link onward', async ({ page, request }) => {
  for (const path of ['/strategy-architecture', '/platforms-engineering', '/ai-intelligence', '/governance-trust']) {
    expect((await request.get(`${BASE_URL}${path}`)).status(), path).toBe(200);
    await gotoPath(page, path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('main a[href]').first()).toBeVisible();
  }
});

test('TS-REQ-F-009-01 Handbook cross-links among Framework, Blueprints, Playbooks, and Insights work', async ({ page, request }) => {
  for (const path of ['/frameworks', '/blueprints', '/playbooks', '/insights']) {
    await gotoPath(page, path);
    const hrefs = await page.locator('main a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    for (const href of hrefs.slice(0, 8)) {
      const response = await request.get(`${BASE_URL}${href.split('#')[0]}`);
      expect(response.status(), href).toBeLessThan(400);
    }
  }
});

test('TS-REQ-F-010-01 Handbook pages keep docs chrome and sidebar state', async ({ page }) => {
  await gotoPath(page, '/frameworks/gain-aiom');
  await expect(siteNav(page)).toBeVisible();
  await expect(page.getByRole('button', { name: /search/i }).or(page.getByLabel(/search/i)).first()).toBeVisible();
  await expect(themeToggle(page).first()).toBeVisible();
  await expect(siteFooter(page)).toBeVisible();
  const sidebarLink = page.locator('nav a[href*="/frameworks/"], aside a[href*="/frameworks/"]').nth(1);
  await sidebarLink.click();
  await expect(page).toHaveURL(/\/frameworks\//);
});
