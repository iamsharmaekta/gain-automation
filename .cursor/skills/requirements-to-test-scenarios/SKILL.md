---
name: requirements-to-test-scenarios
description: >-
  Reads requirement files from the project requirements folder and writes test
  scenarios in the project format. Use when the user asks to create, generate,
  draft, or update test scenarios, test cases, or a test scenario list from
  requirements. If the requirements folder or its files are missing, ask the
  user to provide them before writing any scenarios. Ask the user for the site
  URL before writing scenarios. Do not hardcode a site URL.
---

# Requirements to Test Scenarios

Turn every requirement in this repository into traceable test scenarios.

## When to use

Apply this skill when the user asks to create test scenarios, test cases, or a scenario list from requirements for this project.

## Required input

Look only in the repository root folder named `requirements`.

1. Check whether `requirements/` exists.
2. Check whether it contains at least one readable requirement file (`.md`, `.txt`, `.text`, or similar plain-text document).
3. If the folder is missing, empty, or contains no readable requirement files, **stop**. Ask the user to provide the `requirements` folder and the requirement files. Do not invent requirements. Do not read a similarly named folder such as `requirement/` unless the user explicitly points you there.
4. After the user provides the folder and files, re-check, then continue.

Read every requirement file in `requirements/`. Treat each file as a separate source. Preserve requirement IDs, titles, priorities, observed findings, and acceptance criteria exactly as written.

## Required URL

Ask the user for the site URL before writing any scenario.

1. If the user has not provided a URL, **stop** and ask for it. Do not invent a URL. Do not reuse a URL from an earlier pack, example, or requirement file unless the user confirms it.
2. Use only the URL the user provides as the system under test.
3. Build page URLs from that base URL plus the paths in the requirement files.

Ask clearly, for example:

> Please provide the site URL to use for these test scenarios.

## Workflow

Copy this checklist and track progress:

```
- [ ] Confirm requirements/ exists and contains files
- [ ] Ask the user for the site URL
- [ ] Read every requirement file
- [ ] Read reference.md for the output format
- [ ] Draft scenarios that cover each requirement
- [ ] Write output under test-scenarios/
- [ ] Verify every requirement ID is mapped
```

1. Confirm input as described above. If anything is missing, ask the user and wait.
2. Confirm the site URL as described above. If it is missing, ask the user and wait.
3. Read [reference.md](reference.md) before writing any scenario. Follow that format exactly.
4. For a filled example, see [examples.md](examples.md).
5. Create one scenario document per requirement file, plus a pack index.
6. Write output to `test-scenarios/` at the repository root:
   - `test-scenarios/README.md` — pack index, coverage summary, and open questions
   - `test-scenarios/<source-file-stem>.md` — scenarios for that requirement file
7. Cover every requirement ID. Include positive, negative, and edge scenarios where the requirement implies them. Include user journeys when the source document defines them.
8. Do not invent product behaviour. If a requirement is ambiguous, write the scenario from the stated text and list the gap under Open questions.
9. After writing, verify:
   - Every requirement ID appears in the coverage table
   - Every scenario cites at least one requirement ID
   - Every scenario follows the field order in `reference.md`
   - Priorities match the source document when the source defines them

## Output rules

- Use the scenario IDs, field names, and section order from `reference.md`.
- Keep steps executable by a tester. Use the URL the user provided, plus the control, viewport, or data named in the requirement.
- Record expected results as observable outcomes: status code, visible text, URL, focus, layout, or header.
- When the source records a current observation that differs from the expected bar, keep the expected bar in Expected result and put the observation in Notes.
- Do not execute the tests as part of this skill unless the user also asks to run them.

## If input is missing

Ask clearly, for example:

> The `requirements` folder is missing, or it has no requirement files. Please add the folder and the requirement files to the project root, then tell me to continue.
