# Playwright test layout

## Folders

```
scenario/requirement.md
scripts/autox/                 # Playwright 1.66.1 library and test runner
scripts/test-cases/            # generated Playwright tests
```

## Install

From `scripts/autox`:

```bash
npm init -y
npm install playwright@1.66.1 @playwright/test@1.66.1
npx playwright install
```

Pin both packages to `1.66.1`. Do not upgrade unless the user asks.

## Test files

- `scripts/test-cases/playwright.config.js` — base URL from the URL the user provided, plus browsers and timeouts
- `scripts/test-cases/helpers.js` — shared helpers; import Playwright from `../autox/node_modules/@playwright/test`
- One spec file per scenario area, for example `global.spec.js`, `home.spec.js`, `journeys.spec.js`

## Test rules

- Test title starts with the scenario ID, for example `TS-REQ-G-001-01 Homepage is available`
- Use the URL the user provided. Do not hardcode a site URL in the skill.
- Use scenario test data, steps, and expected results, with paths resolved against the user-provided URL
- Use `request` for HTTP checks and `page` for UI checks
- Use the viewports named in the scenario: desktop `1440x900`, tablet `768x1024`, mobile `390x844`
- Capture a screenshot on failure through Playwright config
- Keep tests independent

## Run

Do not run unless the user asks. When asked, run from `scripts/autox`:

```bash
npx playwright test --config=../test-cases/playwright.config.js
```
