# Decisions and conflicts (decisions.md)

| Item | Value |
|---|---|
| File | docs/baseline/decisions.md |
| Owner | Project Lead coordinates; decision owner is named per row |
| Status | Draft started 16 November 2026. Every row is **Pending** unless an approval is quoted. Nothing here was decided by the drafter. |
| Rule | Both source passages are recorded; none is silently chosen (guide, 1F Step 4). Dependent work waits; independent work continues. |

**Decision owner** is a proposal: the guide says the Project Lead confirms the baseline with the affected owners. **Governing source** and **approval evidence** stay blank until the team decides.

## A. Version and source conflicts

| ID | Question or conflict | Source references and versions | Affected documents | Decision owner | Status | Approval evidence |
|---|---|---|---|---|---|---|
| D-001 | Which Charter is the baseline? Guide lists Charter v7; the file is named v1 (27.08.2026) and says Revision Number 3, Nov 12 2026. Project Authorization approver is "To Be Determined (TBD)". | Guide source inventory; Charter file cover table and Project Authorization; sources.md gap 1 | PRD.md, constitution.md, sources.md | Project Lead | Pending | None |
| D-002 | Manual: file v5 (7.11.2026), Document Control says Version 1.15 (Draft, Reviewed By and Approved By Pending), page header says v1.8. SRS v7 Revision Notes say the same footer problem. | Manual file; SRS v7 Revision Notes "Comparison baseline" | source-alignment.md, all feature specs | Project Lead | Pending | None |
| D-003 | Prioritization: file v3, inside titled "Canvas Business Steps (Homeowner and Seller, 7 steps)", Draft Nov 7 2026 (v5). It lists 8 steps, not 7. | Prioritization file title, scope line and step table | PRD.md section 3 | Project Lead | Pending | None |
| D-004 | US-AC: file v7 (7.11.2026); Admin sheet says Version 8 (from frozen v7, 03.11.2026), updated 07.11.2026. No approval evidence for "frozen" in the file. | US-AC Admin sheet row 2 | traceability.md | Project Lead | Pending | None |
| D-005 | HTA: file v7 (7.11.2026); inside Version 10.0, Draft for review. Its sources cite Manual v1.11 while the Manual file is v1.15. | HTA first paragraph and Sources paragraph | source-alignment.md | Project Lead | Pending | None |
| D-006 | Product name: Project Context v4 overview line says "BuildHubPH"; its last line and all other files say "Canvas". A US-AC comment (Buyer sheet, cell C7) asks if all BuildHubPH mentions should change. | Project Context v4; US-AC comment | PRD.md section 1 | Project Lead | Pending | None |
| D-007 | Prioritization v3 Sources line cites "Project Charter rev 6" and "User Stories v8"; the collected Charter says Revision 3 and the US-AC file is v7. | Prioritization scope/Sources lines; Charter cover | sources.md | Project Lead | Pending | None |
| D-008 | Sources not yet in sources.md: SRS v7 (received, SHA-256 `9078ce2e...2062`), System Components list (received), Sticker Sheet v1, High Fidelity v5, System Model v3, Technology Stack, Component Mapping, Tech-Aligned Prioritization, Algorithm and Security Checklists v1, Benchmarking v2, Privacy Policy v2, Terms v2. Is SRS v7 the frozen baseline? | Guide source inventory; SRS v7 Revision Notes | sources.md, all | Project Lead | Pending | None |

## B. Scope conflicts between sources

| ID | Question or conflict | Source references and versions | Affected documents | Decision owner | Status | Approval evidence |
|---|---|---|---|---|---|---|
| D-009 | Messaging: SRS v7 says Future Release (Not Scheduled); guide 1F Step 1 says record it as pending for R1 after the core flow; Charter lists Messaging for both roles with Oct 2026 dates. Figma still shows Messages tabs. | SRS FR-SC-B-029, FR-SC-S-033; guide 1F Step 1; Charter Scope B/6; navigation.md G-21; style-guide 11 item 8 | PRD.md, B6.1, S8.1, tab bars | Project Lead | Pending | None |
| D-010 | Charter (Rev 3) still lists Messaging, Reviews and Ratings, Fulfillment Exceptions with refunds and replacement; SRS v7, Manual and US-AC label these later releases. | Charter Scope and Milestone 3; SRS v7; Prioritization sections B and C | PRD.md section 5 | Project Lead | Pending | None |
| D-011 | Problem report "Replace or Refund": SRS FRS-B-117 and the Manual (BR-097) keep it as an optional recorded preference in Release 1; style-guide B7.1 gap 2 flags it as Release 2 on the Figma frames; Prioritization section C says the preference is only recorded. Is the control shown in Release 1? | SRS FRS-B-098, FRS-B-117, FRS-B-101; Prioritization C; style-guide Part C B7.1 | B7.1, S9.1 | Project Lead | Pending | None |
| D-012 | Some ACs cited in the design specs are not "1st Semester" in US-AC v7: AC-B-158 (Release 2, online checkout), AC-S-045 (Second Build), AC-S-095 (Release 2), AC-S-147 and AC-S-151 (Candidate for Release 2, new message notice). Confirm they are not built, or remove them from the spec headers. | US-AC RELEASE column; design-spec headers B5.2, S3.1, S5.1, S8.1 | traceability.md | Project Lead with Frontend | Pending | None |
| D-013 | Release labels differ by source: SRS (1st Sem, 2nd Sem, Future Build, Future Release, Live Payment, Not Planned), US-AC (1st Semester, Candidate for Release 2, Release 2 (later, not scheduled), 2nd Semester, Second Build), Manual P3.2 (a to f). How do they map to "Release 1" and "Release 2"? | SRS v7; US-AC v7; Manual P3.2 | PRD.md sections 4 and 5 | Project Lead | Pending | None |
| D-014 | Folder naming: guide uses `specs/<number>-<feature>` (example `001-session-email-verification`); the design specs use System Components numbers (B1.1-buyer-registration). Also, guide puts design-spec.md in each feature folder with spec.md, plan.md; those are not written. | Guide 1F; style-guide.md B0 | specs/ | Project Lead | Pending | None |
| D-015 | Which team member fills the SDD roles (Lead, Frontend, Backend, Database)? Charter lists primary roles that use other names. | Charter Organizational Structure; guide Roles | constitution.md section 4 | Project Lead | Pending | None |
| D-016 | Prioritization section E lists conflicts C1 to C10 (stack vs rules: SMS vs email codes, push vs in-app, PayMongo sandbox, 3 days vs 72 hours / 7 days, state names, typo search, Out for delivery clock). C5 and part of C6 are closed in the file; the rest say Open. Technology Stack is not collected. | Prioritization v3 section E | architecture.md, security.md (Backend) | Project Lead with Backend | Pending. Backend items out of scope for this part | None |

## C. Open items in the shared style (copied from style-guide.md Part A, section 11)

| ID | Question | Decision owner | Status |
|---|---|---|---|
| D-S01 | Orange price text #FF6800 on white is 2.90:1 (fails AA): keep for large price only, or use #C94D00? | Frontend with Project Lead | Pending |
| D-S02 | Type sizes 14 and 22 px are not on the Type Scale | Frontend with Project Lead | Pending |
| D-S03 | Stray Inter font on registration screens | Frontend with Project Lead | Pending |
| D-S04 | Mobile number field: fixed +63 prefix vs SRS FRS-B-004 free entry (09XXXXXXXXX or +639XXXXXXXXX) | Frontend with Project Lead | Pending |
| D-S05 | Checkbox sample text vs screens (Terms and Conditions / Privacy Policy) | Frontend with Project Lead | Pending |
| D-S06 | Status chips beyond Release 1 on the Sticker Sheet | Frontend with Project Lead | Pending |
| D-S07 | Order status names: old list vs Release 1 list | Frontend with Project Lead | Pending |
| D-S08 | Messages tab in both bottom bars (see D-009) | Frontend with Project Lead | Pending |
| D-S09 | Radio card sample shows PayMongo | Frontend with Project Lead | Pending |
| D-S10 | Iconography colors are not Canvas tokens | Frontend with Project Lead | Pending |
| D-S11 | Old ids in sticker notes | Frontend with Project Lead | Pending |
| D-S12 | Touch target size for NFRS-038 not set | Frontend with Project Lead | Pending |
| D-S13 | Dark theme not defined (Light only?) | Frontend with Project Lead | Pending |
| D-S14 | No component for "Simulated code (no email sent)" | Frontend with Project Lead | Pending |

## D. Navigation gaps (copied from navigation.md section 5)

| ID | Gap | Decision owner | Status |
|---|---|---|---|
| G-01 | Supplier landing after sign in unclear (SCR-S-13 vs SCR-S-07) | Frontend with Project Lead | Pending |
| G-02 | Supplier has no way to open Notifications | Frontend with Project Lead | Pending |
| G-03 | Store location row has no screen | Frontend with Project Lead | Pending |
| G-04 | S9.1 problem report view has no SCR number or entry | Frontend with Project Lead | Pending |
| G-05 | SCR-B-09 buttons not read; no retry on None created | Frontend with Project Lead | Pending |
| G-06 | Buyer report view and Your reports list have no entry | Frontend with Project Lead | Pending |
| G-07 | Saved addresses and service areas cannot be edited | Frontend with Project Lead | Pending |
| G-08 | Find address return to SCR-B-02 / SCR-B-06 not drawn | Frontend with Project Lead | Pending |
| G-09 | Shop by category tiles, Top brands, ad banner have no target (ad still says Project Costing) | Frontend with Project Lead | Pending |
| G-10 | Out of reach pickup control not drawn | Frontend with Project Lead | Pending |
| G-11 | Delete cart has no confirm dialog | Frontend with Project Lead | Pending |
| G-12 | Tab label Cart vs Carts; one cart or all carts | Frontend with Project Lead | Pending |
| G-13 | Cancellation request, second failed attempt, pickup not collected results not drawn | Frontend with Project Lead | Pending |
| G-14 | Email change flow differs between buyer and supplier | Frontend with Project Lead | Pending |
| G-15 | Bottom bar rule for sub pages unclear | Frontend with Project Lead | Pending |
| G-16 | Reset password back arrow target not drawn | Frontend with Project Lead | Pending |
| G-17 | Sign out has no confirm or Signing out state | Frontend with Project Lead | Pending |
| G-18 | No screens for S2.2, S5.5, S7.2 | Frontend with Project Lead | Pending |
| G-19 | Unused screen numbers (SCR-B-08, B-12, C-06, C-07, S-04, S-10); SCR-B-14 was Project Costing | Frontend with Project Lead | Pending |
| G-20 | Order status tab names differ | Frontend with Project Lead | Pending |
| G-21 | Frames still show Release 2 links | Frontend with Project Lead | Pending |
| G-22 | Policy documents from Account open no drawn screen | Frontend with Project Lead | Pending |

Full wording and suggested fixes for G-01 to G-22 are in [navigation.md](../navigation.md) section 5. Per-feature gaps are in [style-guide.md](../style-guide.md) Part C and are not repeated here.

## E. Backend and database decisions

None recorded. Authentication ownership, retention and existing-schema questions are for the Backend and Database Developers (out of scope for this part).


## Approved location deferral — 18 November 2026

The Project Lead authorized deferring PSGC acquisition and installation. Phase 2 will supply prototype location data for the Philippines, primarily Metro Manila. Keep its provenance and prototype status visible. Address writes, delivery coverage and full related acceptance remain pending the configured dataset. This scope change permits independent Phase 1 authentication work to continue. Phase 2 import and Phase 3 overall testing still require separate approval.
