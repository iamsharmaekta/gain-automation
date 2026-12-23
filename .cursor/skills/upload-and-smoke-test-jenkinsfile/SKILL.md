---
name: upload-and-smoke-test-jenkinsfile
description: >-
  Uploads this project's Jenkinsfile to the lab Jenkins job and smoke-tests one
  build. Use when the user asks to upload, publish, deploy, or smoke-test the
  Jenkinsfile or Jenkins job. Hardcoded Jenkins URL is http://jenkins.lab:8081/.
  Hardcoded Jenkins job name is gain-automation, the repository folder name.
  If requirements, scenario, scripts, Jenkinsfile, or any other mandatory file
  is missing, stop and ask the user to provide them before uploading.
---

# Upload and Smoke-Test Jenkinsfile

Create or update the lab Jenkins job from this repository, then run one smoke build.

## When to use

Apply this skill when the user asks to upload, publish, deploy, or smoke-test the Jenkinsfile or Jenkins pipeline for this project.

## Hardcoded Jenkins settings

These values are fixed for this skill. Do not ask the user for them. Do not change them unless the user explicitly overrides them.

- Jenkins URL: `http://jenkins.lab:8081/`
- Jenkins job name: `gain-automation`
- The job name is the repository folder name
- Git repository: `https://github.com/iamsharmaekta/gain-automation.git`
- The Git repository is public
- Branch: `main`
- Script path: `Jenkinsfile`
- Job type: Pipeline script from SCM
- Smoke test: yes, trigger one real build and wait for the result
- Jenkins API token: `11ee8081109c2ff32a5e06e39447ecc09f`
- This token is for the local lab Jenkins only. Do not commit this skill folder while the token is stored here.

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
9. `Jenkinsfile` exists at the repository root and contains the six stages listed in [reference.md](reference.md).
10. `Jenkinsfile` is present on `origin/main`. Jenkins checks out from GitHub, not from the local working tree.

If any item is missing, **stop**. Do not upload or smoke-test. Do not invent requirements, scenarios, tests, lockfiles, config, or a Jenkinsfile. Do not commit or push unless the user asks.

Ask the user to provide the missing items, then wait. After they provide them, re-check every item, then continue.

## Required Jenkins login

Jenkins anonymous access is forbidden. Use the API token hardcoded in this skill.

1. Use Jenkins API token `11ee8081109c2ff32a5e06e39447ecc09f`.
2. Jenkins API token auth also needs the Jenkins username. If the username is not already known in this chat, ask for it and wait.
3. Do not invent a username.
4. Do not write the token into `Jenkinsfile`, git, or any committed file.
5. Do not commit this skill folder while it contains the token.

Ask clearly for the username, for example:

> Please provide the Jenkins username for http://jenkins.lab:8081/. The API token is already stored in this skill.

## Workflow

```
- [ ] Confirm requirements, scenario, scripts, gitignore, Playwright config, and Jenkinsfile
- [ ] Confirm Jenkinsfile is on origin/main
- [ ] Use the hardcoded Jenkins API token and confirm the Jenkins username
- [ ] Read reference.md
- [ ] Confirm Jenkins is reachable and login works
- [ ] Create or update job gain-automation from SCM
- [ ] Trigger one smoke build
- [ ] Wait for the build to finish
- [ ] Report build URL, result, and stage evidence
```

1. Confirm every mandatory item. If anything is missing, ask the user and wait.
2. Confirm Jenkins login as described above. Use the hardcoded API token. If the Jenkins username is missing, ask the user and wait.
3. Read [reference.md](reference.md) before calling Jenkins.
4. Confirm `http://jenkins.lab:8081/` responds and the login succeeds.
5. Create the job `gain-automation` if it does not exist. If it exists, update it to the SCM pipeline in `reference.md`.
6. Trigger one build of `gain-automation`.
7. Wait until that build finishes. The Playwright suite can take several minutes.
8. Smoke-test the result:
   - Record the build URL and Jenkins result
   - Confirm the console shows Checkout, Check Node.js, `npm ci`, Chromium install, Playwright run, and publish
   - Confirm JUnit and HTML report links when those plugins published them
9. Report pass or fail. If the build failed, include the first real console error.
10. Do not commit, push, install Jenkins plugins, or change the Jenkinsfile unless the user also asks.

## If input is missing

Ask clearly, for example:

> The Jenkinsfile was not uploaded because required project files are missing: [list each missing item]. Please add them, then tell me to continue.

Name every missing item. Do not create a partial Jenkins job.

## Output rules

- Use only the hardcoded Jenkins URL, job name, public Git URL, and `main` branch from this skill.
- Keep the job as Pipeline script from SCM so `checkout scm` works.
- Do not paste the Jenkinsfile into an inline Pipeline script.
- Keep the Jenkins API token only in this local skill. Do not copy it into committed project files.
- Do not treat a created job as a passed smoke test. The smoke test passes only after one finished build is inspected.
