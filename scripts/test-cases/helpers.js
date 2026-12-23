const { test, expect } = require('../autox/node_modules/@playwright/test');

const BASE_URL = 'https://jitendersharma.dev';
const SAMPLE_ARTICLE = '/insights/ai-governance-lifecycle';
const NOT_FOUND_PATH = '/this-page-should-not-exist-404';

const PRIMARY_NAV = [
  { name: 'G.A.I.N', path: '/frameworks' },
  { name: 'Blueprints', path: '/blueprints' },
  { name: 'Playbooks', path: '/playbooks' },
  { name: 'Enterprise', path: '/enterprise-architecture' },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Insights', path: '/insights' },
  { name: 'Advisory', path: '/advisory' },
  { name: 'About', path: '/about' },
];

const NOT_FOUND_TEXT = /404|this page left the building|page does not exist|not found|could not be found/i;
const SEARCH_SHORTCUT = /⌘K|Command\+K|Ctrl\+K|Control\+K|⌘ K|ctrl\s*K/i;

function siteNav(page) {
  return page.getByRole('navigation', { name: 'Main' });
}

function siteFooter(page) {
  return page.getByRole('contentinfo');
}

function themeToggle(page) {
  return page.getByRole('button', { name: /switch between dark and light mode/i });
}

function logoLink(page) {
  return siteNav(page).getByRole('link', { name: 'Jitender Sharma' }).first();
}

function communityLink(page, name) {
  return siteFooter(page).getByRole('link', { name: new RegExp(`^${name}`) });
}

function mobileSidebar(page) {
  return page.locator('.navbar-sidebar');
}

async function openMobileNav(page) {
  const toggle = page.getByRole('button', { name: /toggle navigation bar/i });
  await expect(toggle).toBeVisible();
  await expect(async () => {
    if ((await toggle.getAttribute('aria-expanded')) !== 'true') {
      await toggle.click();
    }
    await expect(toggle).toHaveAttribute('aria-expanded', 'true', { timeout: 1000 });
    await expect(mobileSidebar(page)).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 15000 });
}

async function closeMobileNav(page) {
  const toggle = page.getByRole('button', { name: /toggle navigation bar/i });
  await expect(async () => {
    if ((await toggle.getAttribute('aria-expanded')) === 'true') {
      const close = page.getByRole('button', { name: /close navigation bar/i });
      if (await close.count()) {
        await close.click();
      } else {
        await page.keyboard.press('Escape');
      }
    }
    await expect(toggle).toHaveAttribute('aria-expanded', 'false', { timeout: 1000 });
  }).toPass({ timeout: 15000 });
}

async function gotoPath(page, path) {
  const url = path.startsWith('http') ? path : `${BASE_URL}${path}`;
  const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
  return response;
}

async function collectInternalLinks(page) {
  return page.$$eval('a[href]', (anchors) =>
    anchors
      .map((anchor) => anchor.getAttribute('href'))
      .filter(Boolean)
      .filter((href) => href.startsWith('/') || href.startsWith('https://jitendersharma.dev'))
      .map((href) => (href.startsWith('http') ? href : `https://jitendersharma.dev${href}`))
  );
}

function htmlHasLangEn(html) {
  return /<html[^>]*\slang=["']en["']/i.test(html);
}

function htmlHasViewport(html) {
  return /<meta[^>]*name=["']viewport["'][^>]*>/i.test(html);
}

module.exports = {
  test,
  expect,
  BASE_URL,
  SAMPLE_ARTICLE,
  NOT_FOUND_PATH,
  NOT_FOUND_TEXT,
  SEARCH_SHORTCUT,
  PRIMARY_NAV,
  gotoPath,
  collectInternalLinks,
  htmlHasLangEn,
  htmlHasViewport,
  siteNav,
  siteFooter,
  themeToggle,
  logoLink,
  communityLink,
  mobileSidebar,
  openMobileNav,
  closeMobileNav,
};
