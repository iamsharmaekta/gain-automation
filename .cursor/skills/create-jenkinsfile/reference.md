# Jenkinsfile prerequisites and template

## Mandatory files

All of these must be present before writing `Jenkinsfile`:

| Path | Required because |
| --- | --- |
| `requirements/` with at least one readable requirement file | The pack starts from requirements |
| `scenario/requirement.md` | Playwright tests are generated from this scenario pack |
| `scripts/autox/package.json` | Jenkins installs the Playwright runtime from this folder |
| `scripts/autox/package-lock.json` | Jenkins runs `npm ci` from the lockfile |
| `scripts/test-cases/playwright.config.js` | Jenkins runs this config |
| At least one `scripts/test-cases/*.spec.js` | Jenkins must have tests to execute |
| `.gitignore` | Keeps `node_modules`, reports, traces, and screenshots out of git |

`scripts/autox/node_modules` is not required in git. Jenkins installs it.

## `.gitignore` bar

`.gitignore` must ignore:

- `node_modules/`
- Playwright HTML reports (`playwright-report/`)
- Playwright traces and screenshots (`test-results/`)

## Playwright config bar

`scripts/test-cases/playwright.config.js` must:

- Use the `list` reporter for console output
- Write JUnit XML for Jenkins Test Result
- Write an HTML report for the Jenkins job page
- Capture screenshots on failure
- Capture traces on failure

JUnit output must be `scripts/test-cases/test-results/junit.xml`.
HTML output must be `scripts/test-cases/playwright-report`.
Failure artifacts must land under `scripts/test-cases/test-results/`.

If the config does not meet this bar, stop and ask the user to update it. Do not write `Jenkinsfile`.

## Jenkinsfile template

Write this file exactly to the repository root as `Jenkinsfile`:

```groovy
pipeline {
  agent { label 'linux-playwright' }

  options {
    timestamps()
  }

  environment {
    CI = 'true'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Check Node.js') {
      steps {
        sh '''
          node -v
          npm -v
        '''
      }
    }

    stage('npm ci in scripts/autox') {
      steps {
        dir('scripts/autox') {
          sh 'npm ci'
        }
      }
    }

    stage('npx playwright install --with-deps chromium') {
      steps {
        dir('scripts/autox') {
          sh 'npx playwright install --with-deps chromium'
        }
      }
    }

    stage('Run npx playwright test --config=../test-cases/playwright.config.js') {
      steps {
        dir('scripts/autox') {
          catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
            sh 'npx playwright test --config=../test-cases/playwright.config.js'
          }
        }
      }
    }

    stage('Publish JUnit, HTML report, and failure artifacts') {
      steps {
        junit testResults: 'scripts/test-cases/test-results/junit.xml', allowEmptyResults: false
        publishHTML(target: [
          allowMissing: false,
          alwaysLinkToLastBuild: true,
          keepAll: true,
          reportDir: 'scripts/test-cases/playwright-report',
          reportFiles: 'index.html',
          reportName: 'Playwright HTML Report'
        ])
        archiveArtifacts artifacts: 'scripts/test-cases/test-results/**', allowEmptyArchive: true
      }
    }
  }
}
```

## Jenkins notes

- The agent needs Node.js and npm.
- The job needs the JUnit and HTML Publisher plugins.
- `npx playwright install --with-deps chromium` needs a Linux agent that can install OS packages.
