# Test scenarios: requirement.text

- Source: requirements/requirement.text
- System under test: https://jitendersharma.dev
- Scope note: Verify that the public site is available, navigable, accurate, and usable on desktop and mobile without broken navigation or missing core content.

## Coverage

| Requirement ID | Title | Priority | Scenario IDs |
| --- | --- | --- | --- |
| REQ-G-001 | Availability | P1 | TS-REQ-G-001-01 |
| REQ-G-002 | Canonical host | P1 | TS-REQ-G-002-01 |
| REQ-G-003 | HTTPS | P1 | TS-REQ-G-003-01, TS-REQ-G-003-02 |
| REQ-G-004 | Language and viewport | P2 | TS-REQ-G-004-01 |
| REQ-G-005 | Shared chrome | P1 | TS-REQ-G-005-01 |
| REQ-G-006 | Header navigation | P1 | TS-REQ-G-006-01 |
| REQ-G-007 | Mobile navigation | P1 | TS-REQ-G-007-01 |
| REQ-G-008 | Logo | P1 | TS-REQ-G-008-01 |
| REQ-G-009 | Theme | P2 | TS-REQ-G-009-01, TS-REQ-G-009-02 |
| REQ-G-010 | Footer links | P2 | TS-REQ-G-010-01 |
| REQ-G-011 | External community URLs | P2 | TS-REQ-G-011-01 |
| REQ-G-012 | Favicon | P3 | TS-REQ-G-012-01 |
| REQ-G-013 | Trailing slash | P2 | TS-REQ-G-013-01, TS-REQ-G-013-02 |
| REQ-G-014 | Unknown URL | P1 | TS-REQ-G-014-01 |
| REQ-G-015 | No broken internal links | P1 | TS-REQ-G-015-01 |
| REQ-H-001 | Title and hero | P1 | TS-REQ-H-001-01 |
| REQ-H-002 | Positioning copy | P2 | TS-REQ-H-002-01 |
| REQ-H-003 | Primary CTAs | P1 | TS-REQ-H-003-01 |
| REQ-H-004 | Profile | P2 | TS-REQ-H-004-01 |
| REQ-H-005 | Signature Framework | P2 | TS-REQ-H-005-01 |
| REQ-H-006 | Core Domains | P2 | TS-REQ-H-006-01 |
| REQ-H-007 | Latest Insights | P2 | TS-REQ-H-007-01 |
| REQ-H-008 | Latest Insights filters | P2 | TS-REQ-H-008-01 |
| REQ-H-009 | View all insights | P2 | TS-REQ-H-009-01 |
| REQ-H-010 | Recency consistency | P2 | TS-REQ-H-010-01 |
| REQ-H-011 | Metadata | P2 | TS-REQ-H-011-01 |
| REQ-S-001 | Search control | P1 | TS-REQ-S-001-01 |
| REQ-S-002 | Query results | P1 | TS-REQ-S-002-01 |
| REQ-S-003 | Empty and nonsense queries | P1 | TS-REQ-S-003-01, TS-REQ-S-003-02 |
| REQ-S-004 | Clear search | P1 | TS-REQ-S-004-01 |
| REQ-S-005 | Search page | P1 | TS-REQ-S-005-01, TS-REQ-S-005-02 |
| REQ-S-006 | Keyboard | P1 | TS-REQ-S-006-01 |
| REQ-I-001 | Listing | P1 | TS-REQ-I-001-01 |
| REQ-I-002 | Pagination | P2 | TS-REQ-I-002-01 |
| REQ-I-003 | Article page | P1 | TS-REQ-I-003-01 |
| REQ-I-004 | Article reading time | P2 | TS-REQ-I-004-01 |
| REQ-I-005 | Tags index | P2 | TS-REQ-I-005-01 |
| REQ-I-006 | Tag listing | P2 | TS-REQ-I-006-01 |
| REQ-I-007 | Archive | P2 | TS-REQ-I-007-01 |
| REQ-I-008 | Author page | P2 | TS-REQ-I-008-01 |
| REQ-I-009 | RSS | P2 | TS-REQ-I-009-01 |
| REQ-I-010 | Internal article links | P2 | TS-REQ-I-010-01 |
| REQ-F-001 | G.A.I.N overview | P1 | TS-REQ-F-001-01 |
| REQ-F-002 | G.A.I.N child pages | P3 | TS-REQ-F-002-01 |
| REQ-F-003 | On-this-page navigation | P3 | TS-REQ-F-003-01 |
| REQ-F-004 | Blueprints overview | P1 | TS-REQ-F-004-01 |
| REQ-F-005 | Playbooks overview | P1 | TS-REQ-F-005-01 |
| REQ-F-006 | Enterprise Architecture | P1 | TS-REQ-F-006-01 |
| REQ-F-007 | Architecture gallery | P1 | TS-REQ-F-007-01 |
| REQ-F-008 | Domain pages | P2 | TS-REQ-F-008-01 |
| REQ-F-009 | Cross-links | P2 | TS-REQ-F-009-01 |
| REQ-F-010 | Docs chrome | P1 | TS-REQ-F-010-01 |
| REQ-A-001 | About landing | P1 | TS-REQ-A-001-01 |
| REQ-A-002 | Tabs | P1 | TS-REQ-A-002-01 |
| REQ-A-003 | Deep link | P2 | TS-REQ-A-003-01, TS-REQ-A-003-02 |
| REQ-A-004 | About content | P2 | TS-REQ-A-004-01 |
| REQ-A-005 | Work content | P2 | TS-REQ-A-005-01 |
| REQ-A-006 | Background content | P2 | TS-REQ-A-006-01 |
| REQ-A-007 | Credentials content | P2 | TS-REQ-A-007-01 |
| REQ-A-008 | Filters | P2 | TS-REQ-A-008-01 |
| REQ-D-001 | Advisory landing | P1 | TS-REQ-D-001-01 |
| REQ-D-002 | Tabs | P1 | TS-REQ-D-002-01 |
| REQ-D-003 | Contact deep link | P1 | TS-REQ-D-003-01 |
| REQ-D-004 | Services | P2 | TS-REQ-D-004-01 |
| REQ-D-005 | Case studies | P2 | TS-REQ-D-005-01 |
| REQ-D-006 | Engagement models | P2 | TS-REQ-D-006-01 |
| REQ-D-007 | Contact details | P1 | TS-REQ-D-007-01 |
| REQ-D-008 | Email link | P1 | TS-REQ-D-008-01 |
| REQ-E-001 | HTML sitemap | P2 | TS-REQ-E-001-01 |
| REQ-E-002 | XML sitemap | P1 | TS-REQ-E-002-01 |
| REQ-E-003 | robots.txt | P2 | TS-REQ-E-003-01 |
| REQ-E-004 | Unique titles | P2 | TS-REQ-E-004-01 |
| REQ-E-005 | Canonical tags | P2 | TS-REQ-E-005-01 |
| REQ-E-006 | Social metadata | P2 | TS-REQ-E-006-01 |
| REQ-E-007 | Index page alias | P2 | TS-REQ-E-007-01 |
| REQ-N-001 | Status | P1 | TS-REQ-N-001-01 |
| REQ-N-002 | Page content | P1 | TS-REQ-N-002-01 |
| REQ-N-003 | Title | P1 | TS-REQ-N-003-01 |
| REQ-X-001 | Skip link | P2 | TS-REQ-X-001-01 |
| REQ-X-002 | Landmarks | P2 | TS-REQ-X-002-01 |
| REQ-X-003 | Headings | P1 | TS-REQ-X-003-01 |
| REQ-X-004 | Images | P2 | TS-REQ-X-004-01 |
| REQ-X-005 | Names | P1 | TS-REQ-X-005-01 |
| REQ-X-006 | Keyboard | P1 | TS-REQ-X-006-01 |
| REQ-X-007 | Tabs | P2 | TS-REQ-X-007-01 |
| REQ-X-008 | Contrast and zoom | P2 | TS-REQ-X-008-01 |
| REQ-X-009 | Target | P2 | TS-REQ-X-009-01 |
| REQ-R-001 | Desktop | P2 | TS-REQ-R-001-01 |
| REQ-R-002 | Mobile | P2 | TS-REQ-R-002-01 |
| REQ-R-003 | Tablet | P2 | TS-REQ-R-003-01 |
| REQ-R-004 | Browsers | P2 | TS-REQ-R-004-01, TS-REQ-R-004-02, TS-REQ-R-004-03, TS-REQ-R-004-04 |
| REQ-R-005 | No overflow | P2 | TS-REQ-R-005-01 |
| REQ-P-001 | Page load | P2 | TS-REQ-P-001-01 |
| REQ-P-002 | Console | P2 | TS-REQ-P-002-01 |
| REQ-P-003 | Assets | P2 | TS-REQ-P-003-01 |
| REQ-P-004 | Cache | P2 | TS-REQ-P-004-01 |
| REQ-C-001 | HTTPS content | P2 | TS-REQ-C-001-01 |
| REQ-C-002 | External links | P2 | TS-REQ-C-002-01 |
| REQ-C-003 | No secrets | P2 | TS-REQ-C-003-01 |
| REQ-C-004 | Contact surface | P2 | TS-REQ-C-004-01 |
| REQ-C-005 | Headers | P3 | TS-REQ-C-005-01 |
| REQ-Z-001 | Invalid insight slug | P1 | TS-REQ-Z-001-01 |
| REQ-Z-002 | Invalid tag slug | P1 | TS-REQ-Z-002-01 |
| REQ-Z-003 | Insights page beyond last page | P2 | TS-REQ-Z-003-01 |
| REQ-Z-004 | Direct load of advisory contact tab | P1 | TS-REQ-Z-004-01 |
| REQ-Z-005 | Direct load of about credentials tab | P1 | TS-REQ-Z-005-01 |
| REQ-Z-006 | Browser back/forward | P2 | TS-REQ-Z-006-01 |
| REQ-Z-007 | Refresh on handbook child page | P2 | TS-REQ-Z-007-01 |
| REQ-Z-008 | Search with special characters | P2 | TS-REQ-Z-008-01 |
| REQ-Z-009 | Theme toggle during navigation | P2 | TS-REQ-Z-009-01 |
| REQ-Z-010 | External links keep original tab | P2 | TS-REQ-Z-010-01 |

## Scenarios

### TS-REQ-G-001-01 — Homepage is available

- Requirement IDs: REQ-G-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Request https://jitendersharma.dev/.
  2. Open the same URL in the browser.
  3. Wait for the page to finish loading.
- Expected result:
  - The response status is HTTP 200.
  - The homepage renders.
  - No Docusaurus baseUrl error banner is shown.
- Evidence:
  - HTTP status
  - Screenshot of the loaded homepage
- Notes:
  - None

### TS-REQ-G-002-01 — www host redirects to apex

- Requirement IDs: REQ-G-002
- Priority: P1
- Type: Functional
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://www.jitendersharma.dev/
- Steps:
  1. Request https://www.jitendersharma.dev/ without following redirects.
  2. Record the status and Location header.
- Expected result:
  - The response status is HTTP 301.
  - The redirect target is https://jitendersharma.dev/.
- Evidence:
  - HTTP status
  - Location header
- Notes:
  - Baseline observation on 23 December 2026: www redirects to apex with HTTP 301. Re-check; do not treat as a permanent product rule.

### TS-REQ-G-003-01 — Site loads over HTTPS with a valid certificate

- Requirement IDs: REQ-G-003
- Priority: P1
- Type: Security
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Request https://jitendersharma.dev/.
  2. Inspect the TLS certificate.
- Expected result:
  - The page loads over HTTPS.
  - The certificate is valid for jitendersharma.dev.
- Evidence:
  - Certificate validity
  - HTTP status
- Notes:
  - None

### TS-REQ-G-003-02 — HTTP redirects to HTTPS

- Requirement IDs: REQ-G-003
- Priority: P2
- Type: Security
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: http://jitendersharma.dev/
- Steps:
  1. Request http://jitendersharma.dev/ without following redirects.
  2. Record the status and redirect target.
- Expected result:
  - HTTP redirects to HTTPS.
- Evidence:
  - HTTP status
  - Location header
- Notes:
  - Preferred bar from the source: http://jitendersharma.dev/ shall redirect to HTTPS.
  - Observed on 23 December 2026: HTTP currently returns 200 without redirect. Record this as a finding if the expected bar is HTTPS-only.
  - Acceptance criteria treat a missing HTTPS redirect as a logged finding that may be non-blocking for an initial baseline.

### TS-REQ-G-004-01 — HTML pages declare language and viewport

- Requirement IDs: REQ-G-004
- Priority: P2
- Type: Functional
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URLs: https://jitendersharma.dev/, /insights, /insights/ai-governance-lifecycle, /about, /advisory, /frameworks, /search
- Steps:
  1. Fetch the HTML of each sample page.
  2. Inspect the html lang attribute and the viewport meta tag.
- Expected result:
  - Every sampled HTML page declares lang="en".
  - Every sampled HTML page includes a mobile viewport meta tag.
- Evidence:
  - HTML snippets of lang and viewport tags
- Notes:
  - The requirement applies to every HTML page. Sample the listed core pages and add more sitemap HTML pages if a failure appears.

### TS-REQ-G-005-01 — Public pages show shared chrome

- Requirement IDs: REQ-G-005
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URLs: https://jitendersharma.dev/, /insights, /about, /advisory, /frameworks
- Steps:
  1. Open each sample public HTML page.
  2. Inspect skip link, header, search, theme toggle, footer groups, and copyright.
- Expected result:
  - Skip to main content is present.
  - Header logo links to /.
  - Search control is present.
  - Theme toggle is present.
  - Footer shows G.A.I.N, Explore, Community, and More links.
  - Copyright text is "Copyright © 2026 Jitender Sharma."
- Evidence:
  - Screenshot of header and footer on each sample page
- Notes:
  - None

### TS-REQ-G-006-01 — Desktop header opens each primary section

- Requirement IDs: REQ-G-006
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - Viewport is desktop 1440x900
- Test data:
  - Start URL: https://jitendersharma.dev/
  - Header items: G.A.I.N -> /frameworks, Blueprints -> /blueprints, Playbooks -> /playbooks, Enterprise -> /enterprise-architecture, Architecture -> /architecture, Insights -> /insights, Advisory -> /advisory, About -> /about
- Steps:
  1. Open https://jitendersharma.dev/ at 1440x900.
  2. Confirm the header exposes G.A.I.N, Blueprints, Playbooks, Enterprise, Architecture, Insights, Advisory, and About.
  3. Open each header item and record the destination URL.
- Expected result:
  - All eight primary items are visible in the desktop header.
  - Each item opens the matching section page.
- Evidence:
  - Screenshot of the desktop header
  - Destination URL for each item
- Notes:
  - None

### TS-REQ-G-007-01 — Mobile menu opens, closes, and keeps theme toggle

- Requirement IDs: REQ-G-007
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - Viewport is mobile 390x844
- Test data:
  - Start URL: https://jitendersharma.dev/
- Steps:
  1. Open https://jitendersharma.dev/ at 390x844.
  2. Activate "Toggle navigation bar".
  3. Confirm the menu lists the same primary items as desktop.
  4. Confirm the theme toggle is available in the open menu.
  5. Close the menu.
- Expected result:
  - The toggle opens a menu with G.A.I.N, Blueprints, Playbooks, Enterprise, Architecture, Insights, Advisory, and About.
  - Theme toggle remains available in the open menu.
  - Close dismisses the menu.
- Evidence:
  - Screenshot of the open mobile menu
  - Screenshot after close
- Notes:
  - None

### TS-REQ-G-008-01 — Logo links home and shows brand text

- Requirement IDs: REQ-G-008
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Start URL: https://jitendersharma.dev/about
- Steps:
  1. Open https://jitendersharma.dev/about.
  2. Inspect the header logo accessible name or alt text.
  3. Confirm brand text "G.A.I.N SYSTEMS" is visible.
  4. Activate the logo.
- Expected result:
  - Accessible name or alt text is "Jitender Sharma".
  - Brand text "G.A.I.N SYSTEMS" is visible.
  - The logo opens the homepage.
- Evidence:
  - Accessible name or alt text
  - Screenshot of header branding
  - Destination URL after logo activation
- Notes:
  - None

### TS-REQ-G-009-01 — Theme toggle switches light and dark modes

- Requirement IDs: REQ-G-009
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - Local storage theme value is unset
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open https://jitendersharma.dev/ with theme local storage unset.
  2. Record the default mode.
  3. Activate the theme toggle and record the new mode.
  4. Activate the theme toggle again.
- Expected result:
  - Default when unset is light, unless the product later changes the default.
  - The toggle switches between light and dark modes.
- Evidence:
  - Screenshots of light and dark modes
- Notes:
  - None

### TS-REQ-G-009-02 — Selected theme persists across reload

- Requirement IDs: REQ-G-009
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - Homepage is loaded
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Switch to dark mode.
  2. Reload the page.
  3. Inspect local storage and the rendered mode.
- Expected result:
  - Dark mode remains selected after reload.
  - The selected mode is stored in local storage.
- Evidence:
  - Screenshot after reload
  - Local storage theme value
- Notes:
  - None

### TS-REQ-G-010-01 — Footer contains required link groups

- Requirement IDs: REQ-G-010
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Inspect footer groups and labels.
  3. Open each footer link and record the destination.
- Expected result:
  - G.A.I.N group includes AIOM, LLM, RAG, Agents, MCP, Observability, Evaluation, Identity.
  - Explore group includes Blueprints, Playbooks, Enterprise, Architecture, Insights.
  - Community group includes LinkedIn, GitHub, X, and those links open in a new tab.
  - More group includes About, Advisory, Sitemap, Tags.
- Evidence:
  - Screenshot of the footer
  - Destination URL for each footer link
- Notes:
  - None

### TS-REQ-G-011-01 — Community links use the published URLs and safe new-tab attributes

- Requirement IDs: REQ-G-011
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - LinkedIn: https://linkedin.com/in/iamsharmajitender
  - GitHub: https://github.com/iamsharmajitender
  - X: https://x.com/msharmajitender
- Steps:
  1. Open the homepage.
  2. Inspect href, target, and rel on LinkedIn, GitHub, and X footer links.
- Expected result:
  - LinkedIn href is https://linkedin.com/in/iamsharmajitender.
  - GitHub href is https://github.com/iamsharmajitender.
  - X href is https://x.com/msharmajitender.
  - Each external link uses target=_blank and rel containing noopener.
- Evidence:
  - Link attributes for the three community URLs
- Notes:
  - None

### TS-REQ-G-012-01 — Favicon is referenced and available

- Requirement IDs: REQ-G-012
- Priority: P3
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Page URL: https://jitendersharma.dev/
  - Favicon URL: https://jitendersharma.dev/img/favicon.ico
- Steps:
  1. Open the homepage and inspect the favicon reference.
  2. Request https://jitendersharma.dev/img/favicon.ico.
- Expected result:
  - The page references /img/favicon.ico.
  - The favicon file returns HTTP 200.
- Evidence:
  - HTML favicon reference
  - HTTP status of /img/favicon.ico
- Notes:
  - Baseline observation: favicon is served from /img/favicon.ico.

### TS-REQ-G-013-01 — Canonical section URLs without a trailing slash return 200

- Requirement IDs: REQ-G-013
- Priority: P2
- Type: Edge
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URLs: /insights, /frameworks, /about, /advisory, /blueprints, /playbooks, /architecture, /enterprise-architecture
- Steps:
  1. Request each canonical section URL without a trailing slash.
  2. Record the HTTP status.
- Expected result:
  - Each canonical section URL without a trailing slash returns HTTP 200.
- Evidence:
  - HTTP status for each URL
- Notes:
  - Observed on 23 December 2026: /insights returns 200.

### TS-REQ-G-013-02 — Trailing-slash section URLs are checked and unexpected 404s recorded

- Requirement IDs: REQ-G-013
- Priority: P2
- Type: Edge
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URLs: /insights/, /frameworks/, /about/, /advisory/
- Steps:
  1. Request each section URL with a trailing slash.
  2. Record the HTTP status.
- Expected result:
  - Both URL forms are covered.
  - Unexpected 404s are recorded.
- Evidence:
  - HTTP status for each trailing-slash URL
- Notes:
  - Observed on 23 December 2026: /insights/ returns 404. Record unexpected 404s as findings. Acceptance criteria treat trailing-slash 404s as logged findings that may be non-blocking for an initial baseline.

### TS-REQ-G-014-01 — Unknown URL returns the branded 404 page

- Requirement IDs: REQ-G-014
- Priority: P1
- Type: Negative
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Path: /this-page-should-not-exist-404
- Steps:
  1. Request https://jitendersharma.dev/this-page-should-not-exist-404.
  2. Open the same URL in the browser.
- Expected result:
  - The response status is HTTP 404.
  - The branded not-found page renders.
- Evidence:
  - HTTP status
  - Screenshot of the 404 page
- Notes:
  - None

### TS-REQ-G-015-01 — Sampled internal links resolve

- Requirement IDs: REQ-G-015
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Pages: home, primary nav destinations, footer destinations, HTML sitemap, sample article /insights/ai-governance-lifecycle
- Steps:
  1. Collect internal links from home, primary nav, footer, sitemap HTML, and the sample article.
  2. Request each collected internal URL.
- Expected result:
  - Each sampled internal link resolves to an HTTP 200 page.
  - No sampled internal link returns 404.
- Evidence:
  - Link list and HTTP status for each URL
- Notes:
  - None

### TS-REQ-H-001-01 — Homepage title and hero match the requirement

- Requirement IDs: REQ-H-001
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Read the document title and H1.
- Expected result:
  - Document title is "Jitender Sharma".
  - H1 is "Architect and engineering leader for enterprise platforms and AI."
- Evidence:
  - Document title
  - Screenshot of the hero
- Notes:
  - None

### TS-REQ-H-002-01 — Hero describes modernization, governed AI, and G.A.I.N

- Requirement IDs: REQ-H-002
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Read the hero copy.
- Expected result:
  - The hero describes enterprise platform modernization and governed AI.
  - The hero names G.A.I.N (Governed AI-Native Systems).
- Evidence:
  - Screenshot of the hero copy
- Notes:
  - None

### TS-REQ-H-003-01 — Homepage primary CTAs open the matching pages

- Requirement IDs: REQ-H-003
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Advisory -> /advisory
  - About me -> /about
  - Explore the G.A.I.N Framework -> /frameworks
- Steps:
  1. Open the homepage.
  2. Activate Advisory and record the destination.
  3. Return home, activate About me, and record the destination.
  4. Return home, activate Explore the G.A.I.N Framework, and record the destination.
- Expected result:
  - Advisory opens /advisory.
  - About me opens /about.
  - Explore the G.A.I.N Framework opens /frameworks.
- Evidence:
  - Screenshot of the CTAs
  - Destination URL for each CTA
- Notes:
  - None

### TS-REQ-H-004-01 — Homepage shows author profile

- Requirement IDs: REQ-H-004
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Inspect the profile area.
- Expected result:
  - Author name Jitender Sharma is shown.
  - A profile image is shown.
  - The role line identifies Enterprise Architect at NAB.
- Evidence:
  - Screenshot of the profile area
- Notes:
  - None

### TS-REQ-H-005-01 — Homepage presents the four G.A.I.N pillars

- Requirement IDs: REQ-H-005
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Read the Signature Framework section.
- Expected result:
  - Grounded: Truth, context, knowledge alignment.
  - Adaptive: Learning, feedback, continuous evolution.
  - Intelligent: Reasoning, agents, decision systems.
  - Native: Scalable, modular, future-ready design.
- Evidence:
  - Screenshot of the four pillars
- Notes:
  - None

### TS-REQ-H-006-01 — Domain cards open the matching domain pages

- Requirement IDs: REQ-H-006
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Strategy & Architecture -> /strategy-architecture
  - Platforms & Engineering -> /platforms-engineering
  - AI & Intelligence -> /ai-intelligence
  - Governance & Trust -> /governance-trust
- Steps:
  1. Open the homepage.
  2. Confirm four domain cards are present.
  3. Open each card and record the destination.
- Expected result:
  - Four domain cards are present.
  - Each card opens its matching domain page.
- Evidence:
  - Screenshot of the domain cards
  - Destination URL for each card
- Notes:
  - None

### TS-REQ-H-007-01 — Latest Insights cards show required fields and open articles

- Requirement IDs: REQ-H-007
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Inspect each Latest Insights card.
  3. Open one card and compare it with the article page.
- Expected result:
  - A Latest Insights section with article cards is present.
  - Each card shows title, summary, date, and reading time.
  - The selected card opens the matching insight article.
- Evidence:
  - Screenshot of Latest Insights
  - Article URL opened from a card
- Notes:
  - Exact latest titles may change. Refresh expected titles from /insights and /insights/rss.xml.

### TS-REQ-H-008-01 — Latest Insights filters change the visible cards

- Requirement IDs: REQ-H-008
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Filter tabs: All, System Design, Under the Hood, Deep Dive, Quantum Cryptography, Architecture
- Steps:
  1. Open the homepage Latest Insights section.
  2. Confirm the listed filter tabs are present.
  3. Confirm All is selected by default.
  4. Select each remaining tab and observe the visible cards.
- Expected result:
  - Filter tabs include at least All, System Design, Under the Hood, Deep Dive, Quantum Cryptography, and Architecture.
  - All is selected by default.
  - Selecting a tab changes the visible cards.
- Evidence:
  - Screenshot of default All state
  - Screenshot after selecting another tab
- Notes:
  - None

### TS-REQ-H-009-01 — View all insights opens the listing

- Requirement IDs: REQ-H-009
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Activate "View all insights".
- Expected result:
  - The control opens /insights.
- Evidence:
  - Destination URL
- Notes:
  - None

### TS-REQ-H-010-01 — Homepage latest insights match listing and RSS

- Requirement IDs: REQ-H-010
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Homepage: https://jitendersharma.dev/
  - Listing: https://jitendersharma.dev/insights
  - RSS: https://jitendersharma.dev/insights/rss.xml
- Steps:
  1. Record the newest insights on the homepage Latest Insights list.
  2. Record the newest insights on /insights.
  3. Record the newest items in /insights/rss.xml.
  4. Compare titles and dates.
- Expected result:
  - Homepage Latest Insights matches the newest published insights on /insights and in RSS, unless a documented editorial rule says otherwise.
- Evidence:
  - Titles and dates from homepage, listing, and RSS
- Notes:
  - Observed on 23 December 2026: /insights and RSS lead with post-quantum articles dated 20 December 2026, while homepage Latest Insights starts with "The AI Governance Lifecycle..." dated 1 December 2026. Treat this as a content-consistency check and log a finding if the mismatch remains.
  - Acceptance criteria treat content consistency issues as logged findings that may be non-blocking for an initial baseline.

### TS-REQ-H-011-01 — Homepage metadata is present

- Requirement IDs: REQ-H-011
- Priority: P2
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Fetch the homepage HTML.
  2. Inspect canonical URL, meta description, and Open Graph image.
- Expected result:
  - Canonical URL is https://jitendersharma.dev/.
  - Meta description is present.
  - Open Graph image is https://jitendersharma.dev/img/jitender-sharma-social.png.
- Evidence:
  - Canonical, description, and og:image values
- Notes:
  - None

### TS-REQ-S-001-01 — Desktop search control is labelled and advertises the shortcut

- Requirement IDs: REQ-S-001
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - Viewport is desktop 1440x900
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage at 1440x900.
  2. Inspect the header search field label and shortcut hint.
- Expected result:
  - The header search field is labelled "Search" and visible on desktop.
  - The UI advertises Command+K / Control+K.
- Evidence:
  - Screenshot of the search control
- Notes:
  - None

### TS-REQ-S-002-01 — Known search terms return matching results that open

- Requirement IDs: REQ-S-002
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Positive terms: RAG, G.A.I.N, post-quantum
- Steps:
  1. Open the homepage search.
  2. Enter RAG and inspect results.
  3. Select a result and record the destination.
  4. Repeat for G.A.I.N and post-quantum.
- Expected result:
  - Each known term returns matching handbook or insight results.
  - Selecting a result opens that page.
- Evidence:
  - Screenshot of results for each term
  - Destination URL of a selected result
- Notes:
  - Additional positive terms from suggested test data: Bedrock, TOGAF.

### TS-REQ-S-003-01 — Empty query does not open a broken page

- Requirement IDs: REQ-S-003
- Priority: P1
- Type: Negative
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: empty
- Steps:
  1. Open search.
  2. Submit or confirm an empty query.
- Expected result:
  - An empty query does not navigate to a broken page.
- Evidence:
  - Screenshot and URL after the empty query
- Notes:
  - None

### TS-REQ-S-003-02 — Nonsense query shows empty results

- Requirement IDs: REQ-S-003
- Priority: P1
- Type: Negative
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: zzzxxyyqq
- Steps:
  1. Open search.
  2. Enter zzzxxyyqq.
  3. Inspect the result state.
- Expected result:
  - An empty-results state is shown.
  - No application error is shown.
- Evidence:
  - Screenshot of the empty-results state
- Notes:
  - None

### TS-REQ-S-004-01 — Clear control empties the search field

- Requirement IDs: REQ-S-004
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: RAG
- Steps:
  1. Open search and enter RAG.
  2. Activate the clear control.
- Expected result:
  - The search field is empty after clear.
- Evidence:
  - Screenshot of the cleared field
- Notes:
  - None

### TS-REQ-S-005-01 — Search page loads with the required title

- Requirement IDs: REQ-S-005
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/search
- Steps:
  1. Request /search.
  2. Open /search in the browser.
- Expected result:
  - /search returns HTTP 200.
  - The page presents a search experience titled "Search the documentation".
- Evidence:
  - HTTP status
  - Screenshot of the search page
- Notes:
  - None

### TS-REQ-S-005-02 — Search query URL loads and can execute RAG

- Requirement IDs: REQ-S-005
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/search?q=RAG
- Steps:
  1. Open /search?q=RAG.
  2. Execute or confirm the query.
- Expected result:
  - The page loads.
  - The RAG query can be executed.
- Evidence:
  - Screenshot of /search?q=RAG results
- Notes:
  - None

### TS-REQ-S-006-01 — Search works with keyboard only

- Requirement IDs: REQ-S-006
- Priority: P1
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: RAG
- Steps:
  1. Focus search using the keyboard.
  2. Type RAG.
  3. Move through results with the keyboard.
  4. Open a result with the keyboard.
  5. Repeat and dismiss search with the keyboard.
- Expected result:
  - Search can be focused, typed into, navigated, opened, and dismissed with keyboard only.
- Evidence:
  - Notes of each keyboard action and resulting focus or URL
- Notes:
  - None

### TS-REQ-I-001-01 — Insights listing shows newest articles first

- Requirement IDs: REQ-I-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights
- Steps:
  1. Request /insights.
  2. Open /insights and read the title and article list.
- Expected result:
  - /insights returns HTTP 200.
  - Title is "Insights | Jitender Sharma".
  - Published articles are listed newest first.
  - Each item shows title, summary, and date.
- Evidence:
  - HTTP status
  - Document title
  - Screenshot of the listing
- Notes:
  - Exact latest titles and dates may change. Refresh from /insights and /insights/rss.xml.
  - Baseline observation: Insights listing currently starts with post-quantum articles from 20 Dec 2026.

### TS-REQ-I-002-01 — Insights pagination pages load without skipped or duplicate articles

- Requirement IDs: REQ-I-002
- Priority: P2
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URLs: /insights/page/2 through /insights/page/11 while those pages exist
- Steps:
  1. Request /insights/page/2 through /insights/page/11 while those pages exist.
  2. Compare article titles on adjacent pages.
- Expected result:
  - Existing pagination pages return HTTP 200.
  - Pagination does not skip or duplicate articles across adjacent pages.
- Evidence:
  - HTTP status for each pagination URL
  - Article titles on adjacent pages
- Notes:
  - Page count may change as insights are published. Test pages that currently exist.

### TS-REQ-I-003-01 — Sample article page shows required content

- Requirement IDs: REQ-I-003
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/ai-governance-lifecycle
- Steps:
  1. Open the sample article.
  2. Inspect title, H1, date, reading time, author, body, and footer.
- Expected result:
  - Page title is unique and ends with "| Jitender Sharma".
  - H1 matches the article title.
  - Publication date and reading time are shown.
  - Author is Jitender Sharma.
  - Body content, headings, tables, and internal links are present where published.
  - Footer chrome is present.
- Evidence:
  - Document title
  - Screenshot of the article
- Notes:
  - If the sample slug is unpublished, use another published insight and record the URL used.

### TS-REQ-I-004-01 — Article reading time is a positive minute count

- Requirement IDs: REQ-I-004
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Article: /insights/ai-governance-lifecycle
  - Homepage card for the same article if present
- Steps:
  1. Open the article and record reading time.
  2. If the same article appears on a homepage card, compare the two values.
- Expected result:
  - Reading time is present on the article page.
  - The value is a positive minute count.
- Evidence:
  - Article reading time
  - Homepage card reading time if compared
- Notes:
  - Minor differences versus homepage cards may be recorded.

### TS-REQ-I-005-01 — Tags index lists tags with post counts

- Requirement IDs: REQ-I-005
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/tags
  - Sample tags: Agents, AI & Intelligence, Architecture, LLM, RAG, Quantum Cryptography, Under the Hood
- Steps:
  1. Open /insights/tags.
  2. Confirm tags and post counts are listed.
  3. Look for the sample tags.
- Expected result:
  - Tags are listed with post counts.
  - Sample tags include Agents, AI & Intelligence, Architecture, LLM, RAG, Quantum Cryptography, and Under the Hood, unless a tag is no longer published.
- Evidence:
  - Screenshot of the tags index
- Notes:
  - Tag names and counts may change as content is published. Assert structure and presence of currently published sample tags.

### TS-REQ-I-006-01 — Tag listing shows only that tag, newest first

- Requirement IDs: REQ-I-006
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/tags/quantum-cryptography
- Steps:
  1. Open /insights/tags/quantum-cryptography.
  2. Inspect listed posts, order, and pagination if present.
- Expected result:
  - Only posts for that tag are listed.
  - Posts are newest first.
  - Pagination works when needed.
- Evidence:
  - Screenshot of the tag listing
- Notes:
  - None

### TS-REQ-I-007-01 — Archive groups insights by year and month

- Requirement IDs: REQ-I-007
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/archive
- Steps:
  1. Open /insights/archive.
  2. Inspect grouping and open one article link.
- Expected result:
  - Published insights are grouped by year/month.
  - Article links work.
- Evidence:
  - Screenshot of the archive
  - Destination of a sample article link
- Notes:
  - None

### TS-REQ-I-008-01 — Author page identifies the author and paginates

- Requirement IDs: REQ-I-008
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/authors/jitender-sharma
- Steps:
  1. Open the author page.
  2. Confirm the author identity and post list.
  3. Open an author pagination page while it exists.
- Expected result:
  - The page identifies the author.
  - Posts are listed.
  - Author pagination pages work while they exist.
- Evidence:
  - Screenshot of the author page
  - HTTP status of a pagination page if present
- Notes:
  - Baseline observation: author archive currently reports 103 posts. Re-check the current count.

### TS-REQ-I-009-01 — RSS feed is published and advertised

- Requirement IDs: REQ-I-009
- Priority: P2
- Type: SEO
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Feed: https://jitendersharma.dev/insights/rss.xml
  - HTML page: https://jitendersharma.dev/insights
- Steps:
  1. Request /insights/rss.xml.
  2. Inspect feed title and recent items.
  3. Open an HTML page and look for the feed advertisement.
- Expected result:
  - The feed returns HTTP 200 and application/xml or RSS XML.
  - The feed title identifies the site or blog.
  - The feed contains recent items with title and link.
  - HTML pages advertise this feed.
- Evidence:
  - HTTP status and content type
  - Feed title and a sample item
  - HTML feed link
- Notes:
  - Baseline observation: RSS currently contains 20 items. Assert recent items with title and link rather than a fixed count.

### TS-REQ-I-010-01 — Internal links from an insight resolve

- Requirement IDs: REQ-I-010
- Priority: P2
- Type: Functional
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Article: https://jitendersharma.dev/insights/ai-governance-lifecycle
- Steps:
  1. Collect links from the sample insight to related insights, frameworks, or playbooks.
  2. Request each collected URL.
- Expected result:
  - Each collected internal link resolves.
- Evidence:
  - Link list and HTTP status
- Notes:
  - None

### TS-REQ-F-001-01 — G.A.I.N overview page presents the framework

- Requirement IDs: REQ-F-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/frameworks
- Steps:
  1. Request /frameworks.
  2. Open the page and read the title and body.
- Expected result:
  - /frameworks returns HTTP 200.
  - Title contains "G.A.I.N".
  - The page explains Governed AI-Native Systems.
  - The page covers why G.A.I.N, AIOM, Governance, and the four core principles.
- Evidence:
  - HTTP status
  - Document title
  - Screenshot of the overview
- Notes:
  - None

### TS-REQ-F-002-01 — G.A.I.N child pages load with unique H1 and in-section navigation

- Requirement IDs: REQ-F-002
- Priority: P3
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - /frameworks/gain-aiom
  - /frameworks/gain-governance
  - /frameworks/gain-llm
  - /frameworks/gain-rag
  - /frameworks/gain-agents
  - /frameworks/gain-mcp
  - /frameworks/gain-observability
  - /frameworks/gain-evaluation
  - /frameworks/gain-identity
  - /frameworks/gain-prompt
- Steps:
  1. Request each G.A.I.N child page listed in section 4.
  2. Open each page and inspect H1 and sidebar or in-section navigation.
- Expected result:
  - Each child page returns HTTP 200.
  - Each child page shows a unique H1.
  - Each child page keeps the docs sidebar or equivalent in-section navigation.
- Evidence:
  - HTTP status and H1 for each child page
- Notes:
  - None

### TS-REQ-F-003-01 — In-page heading links scroll to the section

- Requirement IDs: REQ-F-003
- Priority: P3
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Sample long handbook page: /frameworks/gain-aiom
- Steps:
  1. Open a long handbook page.
  2. Confirm in-page heading links are present.
  3. Activate a heading link.
- Expected result:
  - Long handbook pages provide in-page heading links.
  - Clicking a heading link scrolls to that section.
- Evidence:
  - Screenshot before and after heading-link activation
- Notes:
  - None

### TS-REQ-F-004-01 — Blueprints overview lists capability blueprints

- Requirement IDs: REQ-F-004
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/blueprints
- Steps:
  1. Request /blueprints.
  2. Open the page and read the listed blueprints.
- Expected result:
  - /blueprints returns HTTP 200.
  - The page lists Evaluation, Agents, LLM, Governance, Observability, RAG, and MCP.
- Evidence:
  - HTTP status
  - Screenshot of the blueprint list
- Notes:
  - None

### TS-REQ-F-005-01 — Playbooks overview lists playbook groups

- Requirement IDs: REQ-F-005
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/playbooks
- Steps:
  1. Request /playbooks.
  2. Open the page and read the listed groups.
- Expected result:
  - /playbooks returns HTTP 200.
  - The page lists Evaluation, Agents, LLM, Governance, RAG, MCP, and Observability.
- Evidence:
  - HTTP status
  - Screenshot of the playbook groups
- Notes:
  - None

### TS-REQ-F-006-01 — Enterprise Architecture overview presents required sections

- Requirement IDs: REQ-F-006
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/enterprise-architecture
- Steps:
  1. Request /enterprise-architecture.
  2. Open the page and inspect overview, domains, lifecycle, artefacts, and child links.
- Expected result:
  - The page returns HTTP 200.
  - The EA overview, five domains, lifecycle, artefacts, and links into child EA pages are present.
- Evidence:
  - HTTP status
  - Screenshot of the EA overview
- Notes:
  - None

### TS-REQ-F-007-01 — Architecture gallery lists published notes

- Requirement IDs: REQ-F-007
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/architecture
- Steps:
  1. Request /architecture.
  2. Open the page and look for the named architecture notes.
- Expected result:
  - /architecture returns HTTP 200.
  - Published architecture notes are listed, including enterprise agentic RAG, customer communication platform, hybrid RAG on Bedrock, and large PDF delivery notes.
- Evidence:
  - HTTP status
  - Screenshot of the gallery
- Notes:
  - If a named note is unpublished, record the current published list.

### TS-REQ-F-008-01 — Domain pages load and link onward

- Requirement IDs: REQ-F-008
- Priority: P2
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - /strategy-architecture
  - /platforms-engineering
  - /ai-intelligence
  - /governance-trust
- Steps:
  1. Request each domain page.
  2. Open each page and inspect H1, practice description, and onward links.
- Expected result:
  - Each domain page returns HTTP 200.
  - Each page shows the domain H1.
  - Each page describes the practice.
  - Each page links onward to related handbook content.
- Evidence:
  - HTTP status, H1, and screenshot for each domain page
- Notes:
  - None

### TS-REQ-F-009-01 — Handbook cross-links among Framework, Blueprints, Playbooks, and Insights work

- Requirement IDs: REQ-F-009
- Priority: P2
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Pages: /frameworks, /blueprints, /playbooks, a sample insight
- Steps:
  1. Collect published cross-links among Framework, Blueprints, Playbooks, and Insights.
  2. Open each collected link.
- Expected result:
  - Published cross-links among those sections work.
- Evidence:
  - Link list and destination status
- Notes:
  - Check links where those links are published.

### TS-REQ-F-010-01 — Handbook pages keep docs chrome and sidebar state

- Requirement IDs: REQ-F-010
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/frameworks/gain-aiom
- Steps:
  1. Open a handbook child page.
  2. Confirm header, search, theme toggle, and footer.
  3. Open a sidebar link and confirm the current page is marked.
- Expected result:
  - Header, search, theme toggle, and footer remain present.
  - Sidebar links open the correct child page.
  - The current page is marked in the sidebar.
- Evidence:
  - Screenshot of docs chrome and sidebar
- Notes:
  - None

### TS-REQ-A-001-01 — About landing loads with required title and H1

- Requirement IDs: REQ-A-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Request /about.
  2. Open /about and read title and H1.
- Expected result:
  - /about returns HTTP 200.
  - Title is "About | Jitender Sharma".
  - H1 is "About".
- Evidence:
  - HTTP status
  - Document title
  - Screenshot of About
- Notes:
  - None

### TS-REQ-A-002-01 — About tabs switch sections without a site error

- Requirement IDs: REQ-A-002
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Tabs: About, Work, Background, Credentials
- Steps:
  1. Open /about.
  2. Confirm the four tabs are present.
  3. Select each tab.
- Expected result:
  - Tabs About, Work, Background, and Credentials are exposed.
  - Selecting a tab shows that section without a full site error.
- Evidence:
  - Screenshot of each selected tab
- Notes:
  - None

### TS-REQ-A-003-01 — About background deep link lands on Background

- Requirement IDs: REQ-A-003
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about/background
- Steps:
  1. Open /about/background.
  2. Record the landed URL and selected tab.
- Expected result:
  - The Background tab is selected.
- Evidence:
  - Final URL
  - Screenshot of the Background tab
- Notes:
  - Observed URL: /about?tab=background.

### TS-REQ-A-003-02 — About credentials deep link lands on Credentials

- Requirement IDs: REQ-A-003
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about/credentials
- Steps:
  1. Open /about/credentials.
  2. Record the landed URL and selected tab.
- Expected result:
  - The Credentials tab is selected.
- Evidence:
  - Final URL
  - Screenshot of the Credentials tab
- Notes:
  - None

### TS-REQ-A-004-01 — About tab describes leadership and why the site exists

- Requirement IDs: REQ-A-004
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - /about is open on the About tab
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Open the About tab.
  2. Read the section content.
- Expected result:
  - The About tab describes the author's architecture and engineering leadership, how he leads, and why the site exists.
- Evidence:
  - Screenshot of the About tab
- Notes:
  - None

### TS-REQ-A-005-01 — Work tab describes experience and industries

- Requirement IDs: REQ-A-005
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Open /about and select Work.
  2. Read the Work content.
- Expected result:
  - Work describes current and prior industry experience, including NAB.
  - Industries such as banking, aviation, energy, and retail are described.
- Evidence:
  - Screenshot of the Work tab
- Notes:
  - None

### TS-REQ-A-006-01 — Background tab shows career highlights and timeline

- Requirement IDs: REQ-A-006
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Open /about and select Background.
  2. Read career highlights and the timeline.
- Expected result:
  - Career highlights and a timeline covering the published career arc from 2008 onward are shown.
  - The timeline includes NAB, AusNet, Emirates/HCL/TASC, Sapient, and Tesco.
- Evidence:
  - Screenshot of the Background tab
- Notes:
  - None

### TS-REQ-A-007-01 — Credentials tab shows grouped credentials and verification note

- Requirement IDs: REQ-A-007
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Open /about and select Credentials.
  2. Inspect counts, issuers, current versus historical items, and the LinkedIn note.
- Expected result:
  - Certification counts and grouped credentials are shown.
  - Issuers include NVIDIA, AWS, Databricks, Google, Microsoft, The Open Group, HashiCorp, and The Linux Foundation.
  - Current and historical items are distinguishable.
  - A LinkedIn verification note is present.
- Evidence:
  - Screenshot of the Credentials tab
- Notes:
  - None

### TS-REQ-A-008-01 — Credential or timeline filters update the list when shown

- Requirement IDs: REQ-A-008
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - About Background or Credentials is open
- Test data:
  - URL: https://jitendersharma.dev/about
- Steps:
  1. Open Background and Credentials.
  2. If filters are shown, activate each filter.
- Expected result:
  - If credential or timeline filters are shown, each filter updates the visible list and keeps a selected state.
- Evidence:
  - Screenshot before and after a filter change, or a note that filters are not shown
- Notes:
  - This requirement is conditional on filters being shown.

### TS-REQ-D-001-01 — Advisory landing loads with required title and H1

- Requirement IDs: REQ-D-001
- Priority: P1
- Type: Functional
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
- Steps:
  1. Request /advisory.
  2. Open /advisory and read title and H1.
- Expected result:
  - /advisory returns HTTP 200.
  - Title is "Advisory | Jitender Sharma".
  - H1 is "Advisory".
- Evidence:
  - HTTP status
  - Document title
  - Screenshot of Advisory
- Notes:
  - None

### TS-REQ-D-002-01 — Advisory tabs expose the five sections

- Requirement IDs: REQ-D-002
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Tabs: Services, Approach, Case Studies, Engagement, Contact
- Steps:
  1. Open /advisory.
  2. Confirm the five tabs are present.
  3. Select each tab.
- Expected result:
  - Tabs Services, Approach, Case Studies, Engagement, and Contact are exposed.
  - Selecting a tab shows that section.
- Evidence:
  - Screenshot of each selected tab
- Notes:
  - None

### TS-REQ-D-003-01 — Advisory contact deep link opens Contact

- Requirement IDs: REQ-D-003
- Priority: P1
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory/contact
- Steps:
  1. Open /advisory/contact.
  2. Record the landed URL and selected tab.
- Expected result:
  - The Contact tab is open.
- Evidence:
  - Final URL
  - Screenshot of the Contact tab
- Notes:
  - Observed URL: /advisory?tab=contact.

### TS-REQ-D-004-01 — Services tab describes advisory offers

- Requirement IDs: REQ-D-004
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
- Steps:
  1. Open /advisory and select Services.
  2. Read the offers.
- Expected result:
  - Services describes advisory offers such as cloud and platform modernization, architecture governance, governed AI, and system design.
- Evidence:
  - Screenshot of the Services tab
- Notes:
  - None

### TS-REQ-D-005-01 — Case Studies lists representative outcomes

- Requirement IDs: REQ-D-005
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
- Steps:
  1. Open /advisory and select Case Studies.
  2. Read the listed outcomes.
- Expected result:
  - Case Studies lists representative outcomes, including enterprise cloud modernization, multi-cloud governance, mortgage factory, notification platform, and Emirates.com replatform.
- Evidence:
  - Screenshot of the Case Studies tab
- Notes:
  - None

### TS-REQ-D-006-01 — Engagement tab lists engagement models

- Requirement IDs: REQ-D-006
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
- Steps:
  1. Open /advisory and select Engagement.
  2. Read the listed models.
- Expected result:
  - Engagement lists models such as architecture reviews, strategy workshops, fractional leadership, design authority, and capability uplift.
- Evidence:
  - Screenshot of the Engagement tab
- Notes:
  - None

### TS-REQ-D-007-01 — Contact tab shows location, email, and LinkedIn

- Requirement IDs: REQ-D-007
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
  - Email: jitender.sharma@outlook.com
- Steps:
  1. Open /advisory and select Contact.
  2. Inspect location, email, LinkedIn action, and whether a public form is present.
- Expected result:
  - Melbourne, Australia location statement is shown.
  - Email jitender.sharma@outlook.com is shown as a mailto link.
  - LinkedIn connect action is shown.
  - No public contact form is required.
- Evidence:
  - Screenshot of the Contact tab
- Notes:
  - None

### TS-REQ-D-008-01 — Contact email uses the published mailto address

- Requirement IDs: REQ-D-008
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - Advisory Contact tab is open
- Test data:
  - mailto:jitender.sharma@outlook.com
- Steps:
  1. Inspect the email link href on the Contact tab.
- Expected result:
  - The email link uses mailto:jitender.sharma@outlook.com.
- Evidence:
  - Email href
- Notes:
  - None

### TS-REQ-E-001-01 — HTML sitemap explains site sections

- Requirement IDs: REQ-E-001
- Priority: P2
- Type: SEO
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/sitemap
- Steps:
  1. Request /sitemap.
  2. Open /sitemap and read the listed sections.
- Expected result:
  - /sitemap returns HTTP 200.
  - The page explains G.A.I.N, Blueprints, Playbooks, Enterprise Architecture, Insights, About, Advisory, and Drafts.
- Evidence:
  - HTTP status
  - Screenshot of the HTML sitemap
- Notes:
  - None

### TS-REQ-E-002-01 — XML sitemap lists canonical URLs that return 200

- Requirement IDs: REQ-E-002
- Priority: P1
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/sitemap.xml
- Steps:
  1. Request /sitemap.xml and record content type.
  2. Extract listed URLs.
  3. Request every listed URL.
- Expected result:
  - /sitemap.xml returns HTTP 200 and application/xml.
  - Listed URLs are canonical https://jitendersharma.dev URLs.
  - Every listed URL returns HTTP 200.
- Evidence:
  - HTTP status and content type
  - URL list and status for each sitemap URL
- Notes:
  - Baseline observation: sitemap.xml listed 366 URLs on 23 December 2026. Fetch the current sitemap; do not hard-fail solely because the count changed.
  - Acceptance: no sitemap URL returns 404 or 5xx.

### TS-REQ-E-003-01 — robots.txt is plain text

- Requirement IDs: REQ-E-003
- Priority: P2
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/robots.txt
- Steps:
  1. Request /robots.txt.
  2. Record status and content type.
- Expected result:
  - /robots.txt returns HTTP 200 as text/plain.
- Evidence:
  - HTTP status
  - Content-Type header
- Notes:
  - None

### TS-REQ-E-004-01 — Major pages have unique titles

- Requirement IDs: REQ-E-004
- Priority: P2
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Pages: /, /frameworks, /blueprints, /playbooks, /enterprise-architecture, /architecture, /insights, /advisory, /about, /search
- Steps:
  1. Collect document titles from each major page.
  2. Compare titles for uniqueness and inner-page pattern.
- Expected result:
  - Each major page has a unique document title.
  - Inner pages generally use the pattern "<Page> | Jitender Sharma".
- Evidence:
  - Title list
- Notes:
  - Homepage title is specified separately as "Jitender Sharma" in REQ-H-001.

### TS-REQ-E-005-01 — Indexable pages declare an apex canonical URL

- Requirement IDs: REQ-E-005
- Priority: P2
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Sample pages: /, /insights, /about, /advisory, /frameworks
- Steps:
  1. Fetch each sample page HTML.
  2. Read the canonical link.
- Expected result:
  - Each indexable page declares a canonical URL on https://jitendersharma.dev.
- Evidence:
  - Canonical URL for each sample page
- Notes:
  - None

### TS-REQ-E-006-01 — Pages include Open Graph and Twitter card tags

- Requirement IDs: REQ-E-006
- Priority: P2
- Type: SEO
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Sample pages: /, /insights, /about, /advisory
- Steps:
  1. Fetch each sample page HTML.
  2. Inspect Open Graph and Twitter card tags, including og:image.
- Expected result:
  - Pages include Open Graph and Twitter card tags, including og:image.
- Evidence:
  - og and twitter tag values
- Notes:
  - None

### TS-REQ-E-007-01 — /index does not create a conflicting canonical homepage

- Requirement IDs: REQ-E-007
- Priority: P2
- Type: SEO
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/index
- Steps:
  1. Request /index and record status.
  2. Read the canonical tag on /index and on /.
- Expected result:
  - /index does not create a conflicting canonical homepage.
  - Preferred canonical homepage remains https://jitendersharma.dev/.
- Evidence:
  - HTTP status of /index
  - Canonical tags on /index and /
- Notes:
  - /index is listed in the sitemap and currently returns HTTP 200.

### TS-REQ-N-001-01 — Unknown URLs return HTTP 404

- Requirement IDs: REQ-N-001
- Priority: P1
- Type: Negative
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Path: /this-page-should-not-exist-404
- Steps:
  1. Request https://jitendersharma.dev/this-page-should-not-exist-404.
- Expected result:
  - The response status is HTTP 404.
- Evidence:
  - HTTP status
- Notes:
  - None

### TS-REQ-N-002-01 — 404 page keeps chrome and recovery actions

- Requirement IDs: REQ-N-002
- Priority: P1
- Type: Negative
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Path: /this-page-should-not-exist-404
- Steps:
  1. Open the unknown URL.
  2. Inspect header, footer, not-found message, and recovery actions.
  3. Activate Take me home.
  4. Reopen the 404 page and activate Read Insights instead.
- Expected result:
  - Site header and footer remain present.
  - A clear not-found message is shown.
  - Take me home opens /.
  - Read Insights instead opens /insights.
- Evidence:
  - Screenshot of the 404 page
  - Destination URLs of both recovery actions
- Notes:
  - None

### TS-REQ-N-003-01 — 404 document title identifies not found

- Requirement IDs: REQ-N-003
- Priority: P1
- Type: Negative
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Path: /this-page-should-not-exist-404
- Steps:
  1. Open the unknown URL.
  2. Read the document title.
- Expected result:
  - The 404 document title identifies the page as not found.
- Evidence:
  - Document title
- Notes:
  - None

### TS-REQ-X-001-01 — Skip link moves focus to main content

- Requirement IDs: REQ-X-001
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage.
  2. Activate "Skip to main content".
- Expected result:
  - The skip link is present.
  - Focus moves to main content.
- Evidence:
  - Focus location after skip-link activation
- Notes:
  - None

### TS-REQ-X-002-01 — Pages expose Main navigation, main, and footer landmarks

- Requirement IDs: REQ-X-002
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Sample pages: /, /insights, /about, /advisory
- Steps:
  1. Open each sample page.
  2. Inspect landmarks.
- Expected result:
  - Pages expose navigation named Main, a main content region, and a footer.
- Evidence:
  - Accessibility tree or landmark list
- Notes:
  - None

### TS-REQ-X-003-01 — Pages have one H1 and a usable heading outline

- Requirement IDs: REQ-X-003
- Priority: P1
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Core journeys: home, insights article, about, advisory contact, search, 404
- Steps:
  1. Open each core journey page.
  2. Count H1 elements and inspect heading order in the main article.
- Expected result:
  - Each page has one H1.
  - Heading levels do not skip in a way that breaks the outline of the main article.
- Evidence:
  - Heading list for each core page
- Notes:
  - Acceptance criteria treat a missing H1 on core journeys as a critical accessibility blocker.

### TS-REQ-X-004-01 — Informative images have alt text

- Requirement IDs: REQ-X-004
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Sample pages: /, /insights/ai-governance-lifecycle, /about
- Steps:
  1. Inspect images on the sample pages.
  2. Classify informative versus decorative images.
- Expected result:
  - Informative images have alt text.
  - Decorative images do not create noisy announcements.
- Evidence:
  - Image alt values
- Notes:
  - None

### TS-REQ-X-005-01 — Icon-only controls have accessible names

- Requirement IDs: REQ-X-005
- Priority: P1
- Type: Accessibility
- Layer: UI
- Preconditions:
  - Check navigation toggle on mobile 390x844
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Inspect accessible names for navigation toggle, theme toggle, and search.
- Expected result:
  - Icon-only controls have accessible names, including navigation toggle, theme toggle, and search.
- Evidence:
  - Accessible name of each control
- Notes:
  - Acceptance criteria treat unnamed icon buttons on core journeys as a critical accessibility blocker.

### TS-REQ-X-006-01 — Primary controls are keyboard operable with visible focus

- Requirement IDs: REQ-X-006
- Priority: P1
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Controls: primary navigation, tabs, search, theme toggle, CTAs
- Steps:
  1. Tab through primary navigation, tabs, search, theme toggle, and CTAs.
  2. Operate each control with the keyboard.
  3. Confirm focus remains visible and is not trapped.
- Expected result:
  - All named controls are operable by keyboard.
  - Focus is visible.
- Evidence:
  - Notes of keyboard operation and focus visibility
- Notes:
  - Acceptance criteria treat a keyboard trap or unusable mobile navigation as a critical accessibility blocker.

### TS-REQ-X-007-01 — Tab sets expose tab roles and selected state

- Requirement IDs: REQ-X-007
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Tab sets: About, Advisory, homepage insight filters
- Steps:
  1. Inspect About tabs, Advisory tabs, and homepage insight filters.
  2. Select a tab in each set.
- Expected result:
  - Each tab set exposes tab roles and a selected state.
- Evidence:
  - Role and selected-state values
- Notes:
  - None

### TS-REQ-X-008-01 — Text remains readable in both themes and at 200% zoom

- Requirement IDs: REQ-X-008
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
  - Zoom: 200%
- Steps:
  1. Read homepage text in light mode and dark mode.
  2. Set browser zoom to 200% and inspect layout usability.
- Expected result:
  - Text remains readable in light and dark mode.
  - The layout remains usable at 200% browser zoom.
- Evidence:
  - Screenshots of both themes and 200% zoom
- Notes:
  - None

### TS-REQ-X-009-01 — Core journeys aim for WCAG 2.2 AA

- Requirement IDs: REQ-X-009
- Priority: P2
- Type: Accessibility
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Core journeys: home, insights article, about, advisory contact, search, 404
- Steps:
  1. Review each core journey against WCAG 2.2 AA checks supported by REQ-X-001 through REQ-X-008.
  2. Record blockers and remaining gaps.
- Expected result:
  - Core journeys are reviewed against the WCAG 2.2 AA aim.
  - Critical blockers named in acceptance criteria are recorded: missing H1, unnamed icon buttons, keyboard trap, or unusable mobile navigation.
- Evidence:
  - Accessibility notes per core journey
- Notes:
  - The source states an aim, not a certified audit result. Record findings against the named core journeys.

### TS-REQ-R-001-01 — Desktop layout keeps header controls usable

- Requirement IDs: REQ-R-001
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Viewport is 1440x900
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage at 1440x900.
  2. Use header links, search, and theme toggle.
  3. Check for horizontal page scrolling.
- Expected result:
  - Header links, search, and theme toggle are usable.
  - The page does not require horizontal scrolling.
- Evidence:
  - Screenshot at 1440x900
- Notes:
  - None

### TS-REQ-R-002-01 — Mobile layout reflows and keeps CTAs tappable

- Requirement IDs: REQ-R-002
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Viewport is 390x844
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage at 390x844.
  2. Inspect column layout, header, CTAs, and cards.
- Expected result:
  - Content reflows to a single column.
  - The hamburger menu replaces the full header link row.
  - CTAs and cards remain tappable.
- Evidence:
  - Screenshot at 390x844
- Notes:
  - None

### TS-REQ-R-003-01 — Tablet layout keeps navigation and cards usable

- Requirement IDs: REQ-R-003
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Viewport is 768x1024
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Open the homepage at 768x1024.
  2. Use navigation and inspect cards and primary actions.
- Expected result:
  - Navigation and cards remain usable.
  - Primary actions are not clipped.
- Evidence:
  - Screenshot at 768x1024
- Notes:
  - None

### TS-REQ-R-004-01 — Core journeys pass on latest Chrome

- Requirement IDs: REQ-R-004
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Latest Chrome is available
- Test data:
  - Journeys: J1 through J7
- Steps:
  1. Run core journeys J1 through J7 in latest Chrome.
- Expected result:
  - Core journeys pass on latest Chrome.
- Evidence:
  - Journey pass/fail notes and screenshots
- Notes:
  - None

### TS-REQ-R-004-02 — Core journeys pass on latest Safari

- Requirement IDs: REQ-R-004
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Latest Safari is available
- Test data:
  - Journeys: J1 through J7
- Steps:
  1. Run core journeys J1 through J7 in latest Safari.
- Expected result:
  - Core journeys pass on latest Safari.
- Evidence:
  - Journey pass/fail notes and screenshots
- Notes:
  - None

### TS-REQ-R-004-03 — Core journeys pass on latest Firefox

- Requirement IDs: REQ-R-004
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Latest Firefox is available
- Test data:
  - Journeys: J1 through J7
- Steps:
  1. Run core journeys J1 through J7 in latest Firefox.
- Expected result:
  - Core journeys pass on latest Firefox.
- Evidence:
  - Journey pass/fail notes and screenshots
- Notes:
  - None

### TS-REQ-R-004-04 — Core journeys pass on latest Edge

- Requirement IDs: REQ-R-004
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - Latest Edge is available
- Test data:
  - Journeys: J1 through J7
- Steps:
  1. Run core journeys J1 through J7 in latest Edge.
- Expected result:
  - Core journeys pass on latest Edge.
- Evidence:
  - Journey pass/fail notes and screenshots
- Notes:
  - None

### TS-REQ-R-005-01 — Long content does not force whole-page horizontal scrolling

- Requirement IDs: REQ-R-005
- Priority: P2
- Type: Responsive
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Sample insight and handbook pages with long titles, tables, or code blocks
- Steps:
  1. Open a sample insight page and a sample handbook page.
  2. Inspect long titles, tables, and code blocks.
- Expected result:
  - Long titles, tables, and code blocks do not force unusable horizontal scrolling of the whole page.
  - Wide tables may scroll inside their own container.
- Evidence:
  - Screenshot of a wide table or code block
- Notes:
  - None

### TS-REQ-P-001-01 — Homepage and article become usable without a blank screen

- Requirement IDs: REQ-P-001
- Priority: P2
- Type: Performance
- Layer: UI
- Preconditions:
  - Normal broadband connection
- Test data:
  - https://jitendersharma.dev/
  - https://jitendersharma.dev/insights/ai-governance-lifecycle
- Steps:
  1. Open the homepage and wait until it is usable.
  2. Open the sample article and wait until it is usable.
- Expected result:
  - Each page becomes usable without a blank screen or perpetual loading state.
- Evidence:
  - Screenshot of each usable page
  - Load observation notes
- Notes:
  - Soak testing is out of scope.

### TS-REQ-P-002-01 — Core pages load without breaking JavaScript errors

- Requirement IDs: REQ-P-002
- Priority: P2
- Type: Performance
- Layer: UI
- Preconditions:
  - Browser console is open
- Test data:
  - Core pages: /, /insights, /about, /advisory, /search, /frameworks
- Steps:
  1. Load each core page.
  2. Exercise navigation, search, tabs, and theme switching.
  3. Inspect the console.
- Expected result:
  - Core pages load without uncaught JavaScript errors that break navigation, search, tabs, or theme switching.
- Evidence:
  - Console log for each core page
- Notes:
  - None

### TS-REQ-P-003-01 — Required images and icons load

- Requirement IDs: REQ-P-003
- Priority: P2
- Type: Performance
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Logo, profile image, favicon, social image, 404 image
- Steps:
  1. Open home, a 404 page, and inspect social image references.
  2. Confirm each named asset loads.
- Expected result:
  - Logo, profile image, favicon, social image, and 404 image load.
- Evidence:
  - Asset URLs and load status
- Notes:
  - None

### TS-REQ-P-004-01 — Reload shows current published content

- Requirement IDs: REQ-P-004
- Priority: P2
- Type: Performance
- Layer: HTTP+UI
- Preconditions:
  - A content publish has occurred, or current published content is known from /insights
- Test data:
  - https://jitendersharma.dev/insights
- Steps:
  1. Record cache headers on a static asset and on HTML.
  2. Perform a normal reload of /insights.
  3. Compare visible listing content with the current published listing.
- Expected result:
  - Static assets may be cached.
  - HTML may use short cache headers.
  - After a content publish, a normal reload shows current published content.
- Evidence:
  - Cache headers
  - Screenshot after reload
- Notes:
  - If no publish occurs during the test cycle, compare the reloaded listing with /insights/rss.xml and record that a post-publish check was not available.

### TS-REQ-C-001-01 — Pages do not load mixed active content

- Requirement IDs: REQ-C-001
- Priority: P2
- Type: Security
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - Sample pages: /, /insights, /about, /advisory
- Steps:
  1. Open each sample HTTPS page.
  2. Inspect network requests for active HTTP content.
- Expected result:
  - Pages do not load mixed active content.
- Evidence:
  - Network log of page resources
- Notes:
  - None

### TS-REQ-C-002-01 — New-tab external links include noopener

- Requirement IDs: REQ-C-002
- Priority: P2
- Type: Security
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Sample pages with external links: home footer, advisory contact
- Steps:
  1. Collect external links that use target=_blank.
  2. Inspect rel on each collected link.
- Expected result:
  - External links do not use target=_blank without noopener.
- Evidence:
  - target and rel values
- Notes:
  - None

### TS-REQ-C-003-01 — Public assets do not expose secrets

- Requirement IDs: REQ-C-003
- Priority: P2
- Type: Security
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - Sample HTML and JS from /, /about, /advisory
- Steps:
  1. Fetch public HTML and JS for the sample pages.
  2. Search for credentials, private keys, and unpublished personal data.
- Expected result:
  - Public pages, HTML, and JS do not expose credentials, private keys, or unpublished personal data beyond the published contact email.
- Evidence:
  - Search notes from HTML and JS
- Notes:
  - Published contact email jitender.sharma@outlook.com is allowed.

### TS-REQ-C-004-01 — Advisory contact uses email and LinkedIn only

- Requirement IDs: REQ-C-004
- Priority: P2
- Type: Security
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory
- Steps:
  1. Open Advisory Contact.
  2. Look for a public enquiry form.
- Expected result:
  - The site does not collect advisory enquiries through an unsecured public form.
  - Published contact is email and LinkedIn.
- Evidence:
  - Screenshot of the Contact tab
- Notes:
  - None

### TS-REQ-C-005-01 — Security headers on HTML responses are recorded

- Requirement IDs: REQ-C-005
- Priority: P3
- Type: Security
- Layer: HTTP
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/
- Steps:
  1. Request the homepage HTML.
  2. Record HSTS, CSP, X-Frame-Options or frame-ancestors, X-Content-Type-Options, and Referrer-Policy.
- Expected result:
  - Security headers on the HTML response are recorded, including HSTS, CSP, X-Frame-Options or frame-ancestors, X-Content-Type-Options, and Referrer-Policy.
- Evidence:
  - Response headers
- Notes:
  - Observed on 23 December 2026: those headers were not present on the homepage response. Treat missing headers as findings against a hardening bar, unless the hosting platform documents an accepted exception.
  - Acceptance criteria treat missing security headers as logged findings that may be non-blocking for an initial baseline.

### TS-REQ-Z-001-01 — Invalid insight slug shows the 404 page

- Requirement IDs: REQ-Z-001
- Priority: P1
- Type: Negative
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/this-insight-should-not-exist-404
- Steps:
  1. Request and open an invalid insight slug.
- Expected result:
  - The invalid insight slug shows the 404 page.
- Evidence:
  - HTTP status
  - Screenshot of the 404 page
- Notes:
  - None

### TS-REQ-Z-002-01 — Invalid tag slug shows the 404 page

- Requirement IDs: REQ-Z-002
- Priority: P1
- Type: Negative
- Layer: HTTP+UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/insights/tags/this-tag-should-not-exist-404
- Steps:
  1. Request and open an invalid tag slug.
- Expected result:
  - The invalid tag slug shows the 404 page.
- Evidence:
  - HTTP status
  - Screenshot of the 404 page
- Notes:
  - None

### TS-REQ-Z-003-01 — Insights page beyond the last page is handled safely

- Requirement IDs: REQ-Z-003
- Priority: P2
- Type: Edge
- Layer: HTTP+UI
- Preconditions:
  - Current last insights page is known
- Test data:
  - A page number beyond the last existing insights page
- Steps:
  1. Request an insights page number beyond the last page.
  2. Open the same URL.
- Expected result:
  - The response is HTTP 404 or empty-safe handling.
- Evidence:
  - HTTP status
  - Screenshot of the resulting page
- Notes:
  - The source allows either 404 or empty-safe handling.

### TS-REQ-Z-004-01 — Direct load of advisory contact query selects Contact

- Requirement IDs: REQ-Z-004
- Priority: P1
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/advisory?tab=contact
- Steps:
  1. Open /advisory?tab=contact directly.
- Expected result:
  - The Contact tab is selected.
- Evidence:
  - Screenshot of the selected Contact tab
- Notes:
  - None

### TS-REQ-Z-005-01 — Direct load of about credentials query selects Credentials

- Requirement IDs: REQ-Z-005
- Priority: P1
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/about?tab=credentials
- Steps:
  1. Open /about?tab=credentials directly.
- Expected result:
  - The Credentials tab is selected.
- Evidence:
  - Screenshot of the selected Credentials tab
- Notes:
  - None

### TS-REQ-Z-006-01 — Back and forward restore page and tab

- Requirement IDs: REQ-Z-006
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Start: /about
  - Next: Background tab, then /advisory
- Steps:
  1. Open /about and select Background.
  2. Navigate to /advisory.
  3. Use browser back, then forward.
- Expected result:
  - Back restores the previous page and tab where applicable.
  - Forward restores the later page.
- Evidence:
  - URL and selected tab after back and forward
- Notes:
  - None

### TS-REQ-Z-007-01 — Refresh on a handbook child page keeps the same article

- Requirement IDs: REQ-Z-007
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - URL: https://jitendersharma.dev/frameworks/gain-aiom
- Steps:
  1. Open the handbook child page.
  2. Refresh the browser.
- Expected result:
  - The same article remains displayed.
- Evidence:
  - URL and H1 after refresh
- Notes:
  - None

### TS-REQ-Z-008-01 — Search with special characters does not crash

- Requirement IDs: REQ-Z-008
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: RAG<script>alert(1)</script>
- Steps:
  1. Open search.
  2. Enter a query containing special characters.
- Expected result:
  - The page does not crash.
- Evidence:
  - Screenshot after the special-character query
- Notes:
  - The source does not prescribe a specific special-character string. Use a query that includes punctuation and angle brackets, and record the exact value used.

### TS-REQ-Z-009-01 — Theme selection survives navigation

- Requirement IDs: REQ-Z-009
- Priority: P2
- Type: Edge
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Start URL: https://jitendersharma.dev/
- Steps:
  1. Switch to dark mode on the homepage.
  2. Navigate to /insights and then /about.
- Expected result:
  - Theme does not reset unexpectedly during navigation.
- Evidence:
  - Screenshot of theme after navigation
- Notes:
  - None

### TS-REQ-Z-010-01 — Community links leave the original tab in place

- Requirement IDs: REQ-Z-010
- Priority: P2
- Type: Functional
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Footer links: LinkedIn, GitHub, X
- Steps:
  1. Open the homepage.
  2. Open LinkedIn, GitHub, and X from the footer.
- Expected result:
  - Opening LinkedIn, GitHub, or X does not replace the original tab.
- Evidence:
  - Original tab URL after each external open
- Notes:
  - None

### TS-J1-01 — Discover and read an insight

- Requirement IDs: REQ-H-001, REQ-H-007, REQ-I-003
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - Homepage is available
- Test data:
  - Start URL: https://jitendersharma.dev/
- Steps:
  1. Open home and read the hero.
  2. Open a Latest Insights card.
  3. Read the article.
  4. Return via Insights or the logo.
- Expected result:
  - The homepage hero is visible.
  - The selected card opens the matching article.
  - The article is readable.
  - Insights or the logo returns the visitor to a working page.
- Evidence:
  - Screenshots of home, article, and return page
- Notes:
  - None

### TS-J2-01 — Explore the handbook

- Requirement IDs: REQ-F-001, REQ-F-002, REQ-F-004, REQ-F-005, REQ-F-006
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - Homepage is available
- Test data:
  - Start URL: https://jitendersharma.dev/
- Steps:
  1. Open home.
  2. Open G.A.I.N.
  3. Open AIOM.
  4. Open Blueprints.
  5. Open Playbooks.
  6. Open Enterprise Architecture.
- Expected result:
  - Each handbook section opens.
  - No primary navigation step is blocked.
- Evidence:
  - Screenshot of each handbook stop
- Notes:
  - None

### TS-J3-01 — Evaluate the author

- Requirement IDs: REQ-A-001, REQ-A-002, REQ-A-005, REQ-A-006, REQ-A-007
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Start URL: https://jitendersharma.dev/about
- Steps:
  1. Open About.
  2. Open Work.
  3. Open Background.
  4. Open Credentials.
- Expected result:
  - Each About tab opens and shows its section.
- Evidence:
  - Screenshot of each About tab
- Notes:
  - None

### TS-J4-01 — Seek advisory contact

- Requirement IDs: REQ-D-001, REQ-D-002, REQ-D-005, REQ-D-006, REQ-D-007, REQ-D-008
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Start URL: https://jitendersharma.dev/advisory
  - Email: mailto:jitender.sharma@outlook.com
- Steps:
  1. Open Advisory.
  2. Open Case Studies.
  3. Open Engagement.
  4. Open Contact.
  5. Confirm email and LinkedIn.
- Expected result:
  - Each advisory stop opens.
  - Contact shows the published email and LinkedIn action.
- Evidence:
  - Screenshot of Contact with email and LinkedIn
- Notes:
  - None

### TS-J5-01 — Find content with search

- Requirement IDs: REQ-S-002, REQ-S-005
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Query: RAG
- Steps:
  1. Use header search for "RAG".
  2. Open a result.
  3. Confirm the destination page.
- Expected result:
  - Matching results appear.
  - The selected result opens the destination page.
- Evidence:
  - Screenshot of results and destination page
- Notes:
  - None

### TS-J6-01 — Recover from a bad link

- Requirement IDs: REQ-N-001, REQ-N-002, REQ-G-014
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - None
- Test data:
  - Path: /this-page-should-not-exist-404
- Steps:
  1. Open an unknown URL.
  2. Confirm the 404 page.
  3. Activate Take me home.
- Expected result:
  - The 404 page is shown.
  - Take me home opens the homepage.
- Evidence:
  - Screenshot of 404 and homepage after recovery
- Notes:
  - None

### TS-J7-01 — Mobile visit

- Requirement IDs: REQ-G-007, REQ-G-009, REQ-I-001, REQ-I-003, REQ-R-002
- Priority: P1
- Type: Journey
- Layer: UI
- Preconditions:
  - Viewport is 390x844
- Test data:
  - Start URL: https://jitendersharma.dev/
- Steps:
  1. Open the phone viewport homepage.
  2. Open the menu.
  3. Visit Insights.
  4. Open an article.
  5. Toggle theme.
  6. Return home.
- Expected result:
  - The mobile menu works.
  - Insights and an article open.
  - Theme toggle works.
  - Home is reachable again.
- Evidence:
  - Screenshots of menu, article, theme change, and home
- Notes:
  - None
