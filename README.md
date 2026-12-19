# Mid-Atlantic AV Readiness

**[Live tracker — open and test](https://keiruff.github.io/mid-atlantic-av-readiness/)** · [Decision brief](decision-brief.md) · [Evidence JSON](evidence.json) · [CivicSpan IT Group](https://www.civicspanitgroup.com/)

[![Validate readiness evidence](https://github.com/keiruff/mid-atlantic-av-readiness/actions/workflows/validate.yml/badge.svg)](https://github.com/keiruff/mid-atlantic-av-readiness/actions/workflows/validate.yml)

Independent, source-linked decision-support prototype for fleet, policy and infrastructure teams evaluating autonomous mobility in **Virginia, Washington, D.C., Maryland, and Pennsylvania**. Developed by CivicSpan Technologies LLC DBA CivicSpan IT Group, a Fredericksburg-based engineering IT practice led by a former VDOT design technology specialist.

## Institutional release

**[v1.0.0 — Mid-Atlantic Baseline (December 19, 2026)](https://github.com/keiruff/mid-atlantic-av-readiness/releases/tag/v1.0.0)** · [Changelog](CHANGELOG.md) · [Citation metadata](CITATION.cff) · [MIT License](LICENSE) · [Security policy](SECURITY.md)

Cite: Ruffner, Keisha L. (2026). *Mid-Atlantic AV Readiness* (Version 1.0.0) [Software]. CivicSpan Technologies LLC DBA CivicSpan IT Group. https://github.com/keiruff/mid-atlantic-av-readiness/releases/tag/v1.0.0. [ORCID](https://orcid.org/0009-0003-4380-2281).

The MIT license covers CivicSpan's original code and documentation, including original evidence summaries and blank templates; linked third-party source materials, trademarks, external data and rights are not licensed by CivicSpan. The published release includes a ZIP of the decision brief, curb inventory and depot intake templates.

## What it answers

| Decision gate | Research evidence |
|---|---|
| Operating authority | VA General Assembly and DMV; December 2026 CTB recommendations (not enacted authorization); DC and MD testing processes; PA HAV certification and passenger-service licensing |
| Curb & right-of-way | Va. Code § 46.2-1220, VDOT permit jurisdiction, DC passenger loading rules, Fredericksburg time-dependent parking, Fairfax road-centerline GIS, PA highway occupancy and Philadelphia curb guidance |
| Site & electrical | Local zoning/permit evidence, Philadelphia charger permits, utility coordination and fleet load inputs |
| Operations & reporting | FCC/PBDA availability versus measured connectivity, PennDOT and NHTSA reporting applicability |

The 32 curated evidence records were reviewed December 19, 2026. Click any gate, filter by jurisdiction/workstream/keyword, follow the source, mark research reviewed locally, or export a filtered CSV. The [curb inventory](curb-access-inventory.csv) and [depot intake](depot-site-intake.csv) are unpopulated field templates for authorized site-specific work.

## Run locally

No paid APIs, external libraries, accounts, backend or npm dependencies. Open `index.html` directly, or serve the repo with `python -m http.server 8000`.

```sh
npm test             # built-in Node tests plus generated-data consistency
npm run build:data   # regenerate browser dataset after editing canonical JSON
```

Node 22+ is required only for development/tests. The public Pages demo does not require Node.

## Data & engineering

- `evidence.json`: canonical evidence, authority, scope, status, source and verification step.
- `evidence-model.js`: shared schema validation, filtering and CSV generation.
- `evidence.generated.js`: generated, offline-capable browser dataset.
- `evidence.test.cjs`: schema, invalid-data, filtering, coverage, policy-status, CSV, Pennsylvania gate coverage and drift tests.
- `.github/workflows/validate.yml`: dependency-free continuous validation on pushes and pull requests.
- `decision-brief.md`: decision gates and handoff artifacts.

## Limitations

Source review does not establish site readiness, lawful operation, an issued permit, utility capacity, measured connectivity or any operator's launch plans. A recommendation is not enacted law. GIS centerlines are not curb authorizations. No geofence is certified; no site-level coordinates or proprietary systems are collected. Verify current law, signs, authority, site conditions and written approvals with the responsible entities. This is a selected, manually curated source set—not a comprehensive legal register or live data feed. Browser review checkboxes track research only, never compliance. No affiliation with Tesla or government agencies is implied.

## Work with CivicSpan

CivicSpan can provide scoped, vendor-neutral evidence registers, GIS/document workflows, depot IT assessment and diagnostics, cloud/network inventory and runbook support. Projects require agreed scope and client-provided authorization/resources; no vehicle ownership, speculative equipment purchase or access to proprietary vehicle controls is assumed.

[Contact CivicSpan](https://www.civicspanitgroup.com/contact) · info@civicspanitgroup.com
