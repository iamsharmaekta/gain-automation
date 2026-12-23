---
name: scenarios-to-playwright-tests
description: >-
  Reads scenario/requirement.md and creates Playwright tests for this project.
  Use when the user asks to create, generate, or update Playwright test cases
  from scenarios. If the scenario folder or scenario/requirement.md is missing,
  stop and ask the user to provide them. Ask the user for the site URL before
  writing tests. Do not hardcode a site URL. Installs Playwright 1.66.1 in
  scripts/autox and writes tests under scripts/test-cases.
---

# Scenarios to Playwright Tests

Turn every scenario in `scenario/requirement.md` into a Playwright test.

## When to use

Apply this skill when the user asks to create Playwright tests, test cases, or automation from the scenario pack for this project.

## Required input

Look only for the repository root folder named `scenario`.

1. Check whether `scenario/` exists.
2. Check whether `scenario/requirement.md` exists and is readable.
3. If either is missing, **stop**. Ask the user to provide the `scenario` folder and `scenario/requirement.md`. Do not invent scenarios. Do not read another folder unless the user explicitly points you there.
4. After the user provides them, re-check, then continue.

## Required URL

Ask the user for the site URL before writing any test.

1. If the user has not provided a URL, **stop** and ask for it. Do not invent a URL. Do not reuse a URL from an earlier pack, scenario file, or existing test unless the user confirms it.
2. Use only the URL the user provides as the system under test.
3. Set Playwright `baseURL` and test navigation from that URL.

Ask clearly, for example:

> Please provide the site URL to use for these Playwright tests.

## Workflow

```
- [ ] Confirm scenario/ and scenario/requirement.md exist
- [ ] Ask the user for the site URL
- [ ] Read scenario/requirement.md
- [ ] Read reference.md
- [ ] Install Playwright 1.66.1 in scripts/autox if needed
- [ ] Create scripts/test-cases and write tests
- [ ] Verify every scenario ID has a test
```

1. Confirm input as described above. If anything is missing, ask the user and wait.
2. Confirm the site URL as described above. If it is missing, ask the user and wait.
3. Read [reference.md](reference.md) before installing or writing tests.
4. Ensure Playwright **1.66.1** is installed in `scripts/autox`. The library must live there. Also install `@playwright/test@1.66.1` in the same folder so the tests can run.
5. Install matching Playwright browsers from `scripts/autox`.
6. Create `scripts/test-cases/` if needed.
7. Write Playwright tests that implement every scenario ID in `scenario/requirement.md`. Keep the scenario ID in the test title.
8. Point tests at the URL the user provided.
9. Do not run the full suite unless the user also asks to execute the tests.
10. After writing, verify every scenario ID from `scenario/requirement.md` appears in a test title.

## If input is missing

Ask clearly, for example:

> The `scenario` folder is missing, or `scenario/requirement.md` is not present. Please add them to the project root, then tell me to continue.

## Output rules

- Playwright packages stay in `scripts/autox`.
- Test files stay in `scripts/test-cases`.
- One test per scenario ID.
- Do not add checks that the scenario does not support.
- If a scenario is ambiguous, implement the stated expected result and leave a comment with the open question.
