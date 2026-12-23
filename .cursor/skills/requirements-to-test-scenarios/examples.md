# Example scenarios

These examples show the format in [reference.md](reference.md). They are illustrations, not a generated pack.

## Example: HTTP availability

### TS-REQ-G-001-01 — Homepage is available

- Requirement IDs: REQ-G-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: <BASE_URL>/
- Steps:
  1. Request <BASE_URL>/.
  2. Open the same URL in the browser.
- Expected result:
  - The response status is HTTP 200.
  - The homepage renders.
  - No Docusaurus baseUrl error banner is shown.
- Evidence:
  - HTTP status
  - Screenshot of the loaded homepage
- Notes:
  - None

## Example: expected bar with a recorded observation

### TS-REQ-G-003-01 — Site loads over HTTPS

- Requirement IDs: REQ-G-003
- Priority: P1
- Type: Security
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - HTTPS URL: <BASE_URL>/
  - HTTP URL: <HTTP_BASE_URL>/
- Steps:
  1. Request <BASE_URL>/ and inspect the certificate.
  2. Request <HTTP_BASE_URL>/ and record the status and redirect target.
- Expected result:
  - HTTPS loads with a valid certificate.
  - HTTP redirects to HTTPS.
- Evidence:
  - Certificate validity
  - HTTP status and Location header
- Notes:
  - Source observation on 23 December 2026: HTTP currently returns 200 without redirect. Record this as a finding if the expected bar is HTTPS-only.

## Example: journey

### TS-J1-01 — Discover and read an insight

- Requirement IDs: REQ-H-001, REQ-H-007, REQ-I-003
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - Homepage is available
- Test data:
  - Start URL: <BASE_URL>/
- Steps:
  1. Open the homepage and read the hero.
  2. Open a Latest Insights card.
  3. Read the article title, date, and body.
  4. Return using Insights or the logo.
- Expected result:
  - The homepage hero is visible.
  - The selected card opens the matching article.
  - The article shows title, date, and body content.
  - Insights or the logo returns the visitor to a working site page.
- Evidence:
  - Screenshots of home, article, and return page
- Notes:
  - None
