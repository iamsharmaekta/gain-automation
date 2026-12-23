---
name: create-jenkinsfile
description: >-
  Checks that requirements, scenarios, Playwright scripts, and other Jenkins
  prerequisites exist, then writes the project Jenkinsfile. Use when the user
  asks to create, generate, update, or add a Jenkinsfile, Jenkins pipeline, or
  Jenkins-ready CI for this project. If requirements, scenario, scripts, or any
  other mandatory file is missing, stop and ask the user to provide them before
  writing the Jenkinsfile.
---

# Create Jenkinsfile

Write the repository `Jenkinsfile` only after the Playwright pack is complete.

## When to use

Apply this skill when the user asks to create, generate, update, or add a Jenkinsfile or Jenkins pipeline for this project.

## Required input

Check every mandatory item below. Look only at these repository-root paths.

1. `requirements/` exists and contains at least one readable requirement file (`.md`, `.txt`, `.text`, or similar plain-text document).
2. `scenario/` exists and `scenario/requirement.md` is readable.
3. `scripts/autox/package.json` exists and pins Playwright.
4. `scripts/autox/package-lock.json` exists so Jenkins can run `npm ci`.
5. `scripts/test-cases/playwright.config.js` exists.
6. `scripts/test-cases/` contains at least one `*.spec.js` Playwright test.
7. `.gitignore` exists and ignores `node_modules`, Playwright reports, traces, and screenshots.
8. `scripts/test-cases/playwright.config.js` writes console list output, JUnit XML, an HTML report, screenshots on failure, and traces on failure.

If any item is missing, **stop**. Do not write or update `Jenkinsfile`. Do not invent requirements, scenarios, tests, lockfiles, or config. Do not read a similarly named folder unless the user explicitly points you there.

Ask the user to provide the missing items, then wait. After they provide them, re-check every item, then continue.

Read [reference.md](reference.md) for the exact mandatory checklist, Playwright config bar, and Jenkinsfile template.

## Workflow

```
- [ ] Confirm requirements/ has a readable requirement file
- [ ] Confirm scenario/requirement.md exists
- [ ] Confirm scripts/autox/package.json and package-lock.json exist
- [ ] Confirm scripts/test-cases/playwright.config.js and at least one spec exist
- [ ] Confirm .gitignore covers node_modules, reports, traces, and screenshots
- [ ] Confirm Playwright config writes list, JUnit, HTML, screenshots, and traces
- [ ] Read reference.md
- [ ] Write Jenkinsfile at the repository root
- [ ] Verify the Jenkinsfile stages match the template
```

1. Confirm every mandatory item. If anything is missing, ask the user and wait.
2. Read [reference.md](reference.md) before writing.
3. Write `Jenkinsfile` at the repository root using the template in `reference.md`. If `Jenkinsfile` already exists, replace it with that template so the pipeline stays consistent.
4. Do not commit, push, or create a Jenkins job unless the user also asks.
5. After writing, verify the Jenkinsfile contains these stages in order:
   - Checkout
   - Check Node.js
   - npm ci in scripts/autox
   - npx playwright install --with-deps chromium
   - Run npx playwright test --config=../test-cases/playwright.config.js
   - Publish JUnit, HTML report, and failure artifacts

## If input is missing

Ask clearly, for example:

> The Jenkinsfile was not created because required project files are missing: [list each missing item]. Please add them, then tell me to continue.

Name every missing item. Do not create a partial Jenkinsfile.

## Output rules

- Write only `Jenkinsfile` unless the user also asks to change other files.
- Keep install and test commands running from `scripts/autox`.
- Keep report paths aligned with `scripts/test-cases/playwright.config.js`.
- Do not hardcode a site URL in the Jenkinsfile.
- Do not commit `node_modules`.
