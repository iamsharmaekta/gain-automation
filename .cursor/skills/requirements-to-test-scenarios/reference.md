# Test scenario format

Use this format for every scenario pack generated from `requirements/`.

## Pack layout

```
test-scenarios/
├── README.md
└── <source-file-stem>.md
```

- One scenario document per requirement file.
- `<source-file-stem>` is the requirement file name without its extension.
- `README.md` is the pack index.

## Pack index (`test-scenarios/README.md`)

```markdown
# Test scenario pack

- Generated from: requirements/<file>, ...
- Source date: <date from the requirement file, or generation date>
- Scenario count: <n>
- Requirement count: <n>

## Coverage summary

| Requirement ID | Title | Priority | Scenario IDs | Source file |
| --- | --- | --- | --- | --- |
| REQ-G-001 | Availability | P1 | TS-REQ-G-001-01 | requirement.text |

## Journeys

| Journey ID | Title | Scenario IDs |
| --- | --- | --- |
| J1 | Discover and read | TS-J1-01 |

## Open questions

- <ambiguity or missing data that blocked a precise expected result>
```

Rules for the index:

- List every requirement ID from every source file.
- A requirement may map to more than one scenario.
- A scenario may cover more than one requirement only when the steps are the same check.
- If the source has no journey section, omit the Journeys table.

## Scenario document (`test-scenarios/<source-file-stem>.md`)

```markdown
# Test scenarios: <source file name>

- Source: requirements/<file name>
- System under test: <URL provided by the user>
- Scope note: <one sentence from the source objective or scope>

## Coverage

| Requirement ID | Title | Priority | Scenario IDs |
| --- | --- | --- | --- |
| REQ-G-001 | Availability | P1 | TS-REQ-G-001-01 |

## Scenarios

### TS-REQ-G-001-01 — Homepage is available

- Requirement IDs: REQ-G-001
- Priority: P1
- Type: Functional
- Layer: UI
- Preconditions:
  - Site is reachable at <BASE_URL>
- Test data:
  - URL: <BASE_URL>/
- Steps:
  1. Open <BASE_URL>/ in the browser.
  2. Wait for the page to finish loading.
- Expected result:
  - The response status is HTTP 200.
  - The homepage renders.
  - No Docusaurus baseUrl error banner is shown.
- Evidence:
  - HTTP status
  - Screenshot of the loaded homepage
- Notes:
  - None
```

## Field rules

Write every scenario with these fields, in this order:

| Field | Rule |
| --- | --- |
| Heading | `### <Scenario ID> — <short title>` |
| Requirement IDs | One or more IDs from the source. Never leave this blank. |
| Priority | `P1`, `P2`, or `P3`. Use the source priority guide when present. If the source is silent, use `P2` and say so in Notes. |
| Type | One of: `Functional`, `Negative`, `Edge`, `Accessibility`, `Responsive`, `SEO`, `Security`, `Performance`, `Journey` |
| Layer | One of: `HTTP`, `UI`, `HTTP+UI` |
| Preconditions | State that must already be true. Use `None` if the scenario starts from a cold open. |
| Test data | URLs, search terms, viewports, accounts, or files. Use `None` if unused. |
| Steps | Numbered tester actions. One action per step. |
| Expected result | Observable outcomes. One bullet per assertion. |
| Evidence | What to capture: status, screenshot, console, header, or feed body. |
| Notes | Observations, findings, or assumptions. Use `None` if unused. |

## Scenario ID rules

- Requirement scenario: `TS-<Requirement ID>-<nn>`  
  Example: `TS-REQ-G-001-01`, `TS-REQ-G-001-02`
- Journey scenario: `TS-<Journey ID>-<nn>`  
  Example: `TS-J1-01`
- Use two-digit sequence numbers starting at `01`.
- Keep IDs stable if the pack is regenerated from the same requirement IDs.

## Coverage rules

Create at least one scenario for every requirement ID.

Add extra scenarios when the requirement implies a distinct check:

- Both success and failure, for example a valid search and a nonsense search
- Both URL forms, for example `/insights` and `/insights/`
- Desktop and mobile, when the requirement names both
- Each named viewport, browser, tab, or CTA when the requirement lists them as separate expected results

Keep one scenario when the requirement is a single observable check.

## Priority rules

When the source defines a priority guide, follow it.

Default mapping when the source uses the guide from a website requirement pack:

- `P1`: availability, navigation, core pages, contact, search, 404, sitemap health
- `P2`: filters, pagination, metadata, RSS, theme persistence, responsive layout
- `P3`: visual polish, secondary handbook pages, header hardening

If a requirement is listed in acceptance criteria as blocking, mark its scenarios `P1`.

## Type and layer rules

- Use `HTTP` when the check is status, redirect, header, or feed content.
- Use `UI` when the check is visible content, interaction, keyboard, or layout.
- Use `HTTP+UI` when both status and rendered page matter.
- Use `Negative` for unknown URLs, nonsense input, and missing content.
- Use `Edge` for trailing slashes, deep links, refresh, back/forward, and special characters.
- Use `Journey` for end-to-end flows defined in the source.

## Writing rules

- Use the URL the user provided as `<BASE_URL>`. Do not hardcode a site URL in the skill or in generated scenarios.
- Quote expected titles, headings, labels, and paths from the requirement. Combine those paths with `<BASE_URL>`.
- Prefer the requirement's sample data. If the source has a Suggested test data section, use those values.
- Keep content-count assertions flexible when the source says titles, dates, or counts may change. Assert presence and structure, and name the data source to refresh from.
- If the source says to record a finding, still write the expected bar, then put the current observation in Notes.
- Do not add checks that the requirement does not support.

## Completeness check

A pack is complete only when:

1. `test-scenarios/README.md` exists.
2. Every requirement file has a matching scenario document.
3. Every requirement ID is in the coverage tables.
4. Every scenario uses the fields and ID rules in this file.
5. Open questions lists every requirement that could not be turned into a precise expected result.
