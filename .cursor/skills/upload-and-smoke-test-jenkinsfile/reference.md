# Jenkins upload and smoke-test reference

## Hardcoded settings

| Setting | Value |
| --- | --- |
| Jenkins URL | `http://jenkins.lab:8081/` |
| Jenkins job name | `gain-automation` |
| Job name source | repository folder name |
| Git URL | `https://github.com/iamsharmaekta/gain-automation.git` |
| Git visibility | public |
| Branch | `main` |
| Script path | `Jenkinsfile` |
| Smoke test | one real build |
| Jenkins API token | `11ee8081109c2ff32a5e06e39447ecc09f` |

## Jenkinsfile stage bar

`Jenkinsfile` must contain these stages:

1. Checkout
2. Check Node.js
3. npm ci in scripts/autox
4. npx playwright install --with-deps chromium
5. Run npx playwright test --config=../test-cases/playwright.config.js
6. Publish JUnit, HTML report, and failure artifacts

## Auth

Use the hardcoded API token. Ask only for the Jenkins username if it is not already known.

```bash
export JENKINS_URL='http://jenkins.lab:8081'
export JENKINS_USER='<username from user>'
export JENKINS_TOKEN='11ee8081109c2ff32a5e06e39447ecc09f'
export JENKINS_JOB='gain-automation'
```

Do not commit this skill folder while the token is stored here.

Get a crumb after login:

```bash
curl -sS -u "$JENKINS_USER:$JENKINS_TOKEN" \
  -c /tmp/jenkins-cookies.txt \
  "$JENKINS_URL/crumbIssuer/api/json"
```

Send `Jenkins-Crumb` on POST requests. Confirm login with:

```bash
curl -sS -u "$JENKINS_USER:$JENKINS_TOKEN" \
  "$JENKINS_URL/whoAmI/api/json"
```

Stop if `authenticated` is not true for the supplied user.

## Job config

Use Pipeline script from SCM. Do not use an inline script. `checkout scm` needs SCM.

```xml
<?xml version='1.1' encoding='UTF-8'?>
<flow-definition plugin="workflow-job">
  <description>gain-automation Playwright pipeline</description>
  <keepDependencies>false</keepDependencies>
  <properties/>
  <definition class="org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition" plugin="workflow-cps">
    <scm class="hudson.plugins.git.GitSCM" plugin="git">
      <configVersion>2</configVersion>
      <userRemoteConfigs>
        <hudson.plugins.git.UserRemoteConfig>
          <url>https://github.com/iamsharmaekta/gain-automation.git</url>
        </hudson.plugins.git.UserRemoteConfig>
      </userRemoteConfigs>
      <branches>
        <hudson.plugins.git.BranchSpec>
          <name>*/main</name>
        </hudson.plugins.git.BranchSpec>
      </branches>
      <doGenerateSubmoduleConfigurations>false</doGenerateSubmoduleConfigurations>
      <submoduleCfg class="empty-list"/>
      <extensions/>
    </scm>
    <scriptPath>Jenkinsfile</scriptPath>
    <lightweight>true</lightweight>
  </definition>
  <triggers/>
  <disabled>false</disabled>
</flow-definition>
```

The public repository needs no Git credential ID.

## Create or update

Check whether the job exists:

```bash
curl -sS -o /tmp/jenkins-job.json -w '%{http_code}\n' \
  -u "$JENKINS_USER:$JENKINS_TOKEN" \
  "$JENKINS_URL/job/$JENKINS_JOB/api/json"
```

Create when the status is 404:

```bash
curl -sS -X POST -u "$JENKINS_USER:$JENKINS_TOKEN" \
  -H "Jenkins-Crumb: $JENKINS_CRUMB" \
  -H 'Content-Type: application/xml' \
  --data-binary @/tmp/gain-automation-job.xml \
  "$JENKINS_URL/createItem?name=$JENKINS_JOB"
```

Update when the job already exists:

```bash
curl -sS -X POST -u "$JENKINS_USER:$JENKINS_TOKEN" \
  -H "Jenkins-Crumb: $JENKINS_CRUMB" \
  -H 'Content-Type: application/xml' \
  --data-binary @/tmp/gain-automation-job.xml \
  "$JENKINS_URL/job/$JENKINS_JOB/config.xml"
```

Write the XML above to `/tmp/gain-automation-job.xml` before create or update.

## Smoke test

Trigger one build:

```bash
curl -sS -X POST -u "$JENKINS_USER:$JENKINS_TOKEN" \
  -H "Jenkins-Crumb: $JENKINS_CRUMB" \
  -D /tmp/jenkins-build.headers \
  "$JENKINS_URL/job/$JENKINS_JOB/build"
```

Poll until `building` is false:

```bash
curl -sS -u "$JENKINS_USER:$JENKINS_TOKEN" \
  "$JENKINS_URL/job/$JENKINS_JOB/lastBuild/api/json"
```

Then read:

- `$JENKINS_URL/job/gain-automation/lastBuild/`
- `$JENKINS_URL/job/gain-automation/lastBuild/consoleText`
- `$JENKINS_URL/job/gain-automation/lastBuild/testReport/`
- `$JENKINS_URL/job/gain-automation/lastBuild/Playwright_HTML_Report/`

Wait up to 45 minutes. Poll about every 15 seconds.

## Pass bar

The smoke test passes only when all of these are true:

- Jenkins accepted the job config
- One build started and finished
- Console output shows the six Jenkinsfile stages
- The build result is `SUCCESS`

If the job is created but the build fails, report the smoke test as failed and include the build URL plus the first real error.
