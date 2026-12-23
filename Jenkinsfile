pipeline {
  agent { label 'linux-playwright' }

  options {
    timestamps()
  }

  environment {
    CI = 'true'
    PLAYWRIGHT_WORKERS = '6'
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
          nproc
          echo "PLAYWRIGHT_WORKERS=${PLAYWRIGHT_WORKERS}"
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

    stage('npx playwright install --with-deps chromium firefox webkit') {
      steps {
        dir('scripts/autox') {
          sh 'npx playwright install --with-deps chromium firefox webkit'
        }
      }
    }

    stage('Run npx playwright test --config=../test-cases/playwright.config.js') {
      steps {
        dir('scripts/autox') {
          catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
            sh '''
              rm -rf ../test-cases/allure-results
              npx playwright test --config=../test-cases/playwright.config.js --workers="${PLAYWRIGHT_WORKERS}"
            '''
          }
        }
      }
    }

    stage('Publish JUnit, HTML report, Allure, and failure artifacts') {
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
        allure commandline: 'allure', includeProperties: false, jdk: '', results: [[path: 'scripts/test-cases/allure-results']]
        archiveArtifacts artifacts: 'scripts/test-cases/test-results/**,scripts/test-cases/allure-results/**', allowEmptyArchive: true
      }
    }
  }
}
