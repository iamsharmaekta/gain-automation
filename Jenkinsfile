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
