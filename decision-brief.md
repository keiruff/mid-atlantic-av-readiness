# Fleet & policy decision brief

**Scope:** Virginia (Fredericksburg, Spotsylvania, Fairfax and Richmond), Washington, D.C., Maryland, Pennsylvania, and selected federal dependencies. Evidence reviewed 2026-12-19; this is a research workflow, not a compliance opinion or operating plan.

## Time-sensitive Virginia policy

The December 2026 Commonwealth Transportation Board [briefing](https://townhall.virginia.gov/L/GetFile.cfm?File=Meeting%5C78%5C44399%5CAgenda_VDOT_new_v1.pdf#page=198) describes the working group's recommendation to pursue commercial Level 4 automated driving system legislation with DMV oversight. Some issues did not reach consensus. Review enacted/effective changes in the 2027 legislative session and seek agency confirmation; do not infer the state has approved commercial driverless service. [2025 chapter 498](https://law.lis.virginia.gov/uncodifiedacts/2025/session1/chapter498/) establishes the study; [2026 chapter 738](https://law.lis.virginia.gov/uncodifiedactssub/2026/session1/chapter738/) adds the workforce-impact assessment.

## Pennsylvania: distinct operating and site dependencies

Pennsylvania's [Title 75 Chapter 85](https://www.legis.state.pa.us/WU01/LI/LI/CT/HTM/75/00.085..HTM) and [PennDOT certification guidance](https://www.pa.gov/agencies/penndot/research-planning-and-innovation/automated-vehicle/av-operations-in-pa) establish a pathway for highly automated vehicle testing and operation. Confirm the specific certificate and separate passenger-service authorization under § 8509 where applicable. Check state highway occupancy permits, municipality-specific depot land use and curb rules, Philadelphia charging permits, actual utility capacity, provider-confirmed connectivity, and reporting obligations before closing any gate. No operator-specific approval is represented.

## Decision gates and acceptance evidence

| Gate | Evidence owner / counterpart | Deliverable before closing gate |
|---|---|---|
| Operating authority | Operator counsel and applicable DMV/DOT | Written determination of service classification, testing vs commercial operation, insurance evidence and all applicable effective authorizations |
| Curb & ROW | Road owner, local parking/transportation authority | Location inventory with source, curb side, rules/time windows, accessibility verification, sign/field confirmation and written authority where necessary |
| Site & electrical | Local zoning/building authority, serving utility, licensed electrical engineer | Use classification, site/entrance permit dependencies, written utility feasibility and reviewed load assumptions; no presumed MW availability |
| Operations & reporting | Authorized fleet safety / infrastructure IT leads | ISP confirmation and measured link tests, access review, inventory, monitoring and escalation acceptance criteria; applicability of required reports |

**No gate is closed by this prototype.** The source records explain potential requirements and actions, not proof of compliance.

## Handoff workflow

1. Confirm client scope, authorized locations, operator classification and responsible roles.
2. Filter the tracker for the applicable region and gate. Export a CSV for an evidence review meeting.
3. Populate the blank [curb inventory](curb-access-inventory.csv) and [depot intake](depot-site-intake.csv) with authorized project inputs. Store private coordinates, facility designs, network details and utility responses only in approved client systems, not the public repository.
4. Resolve discrepancies with the owning authority, engineering team or utility. Record the evidence date, source, decision owner and unresolved items.
5. Deliver a traceable decision register and action list; no operating recommendation or certification is implied.

## Data maintenance

Canonical JSON and generated browser data are versioned together. Each record has a stable ID, source type, date, responsible authority, decision gate, evidence summary, next verification step and suggested deliverable. Update individual dates only after reviewing their sources. For a new source, distinguish enacted law, governmental recommendation, guidance and public dataset. Never convert a roadmap, generalized GIS feature, provider-reported coverage or program eligibility into a confirmed permit/capacity. Manual source review is still required; automated tests check structural integrity, not legal interpretation or live source availability.

## CivicSpan engagement

A limited-scope research/IT deliverable can be performed remotely from authorized public sources first. Field visits, equipment, utility upgrades and any implementation are independently scoped and resourced by the client. CivicSpan is not an AV operator, regulator, charging-network roaming provider, or Tesla affiliate.
