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
  PRIMARY_NAV,
  gotoPath,
  collectInternalLinks,
  htmlHasLangEn,
  htmlHasViewport,
};
