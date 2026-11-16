# Source alignment (source-alignment.md)

| Item | Value |
|---|---|
| File | docs/baseline/source-alignment.md |
| Owner | Project Lead maintains. Each developer writes the rows for their area (guide, 1F, Step 3). |
| Status | Draft for review, 16 November 2026. Not pushed to the repository. |
| What this file is | Which source passage supports which development document. It does not copy the sources. [sources.md](sources.md) says which documents exist; [traceability.md](traceability.md) later says where each requirement was built and checked. |
| This user's part | Frontend rows are filled from the design specs already written. Backend and database rows are listed with "Out of scope for this part" so the gap stays visible. |

**Review status labels** (guide, 1F, Step 3): **Aligned** = the passage was read and the destination section uses it. **Pending** = the destination is planned but not written. **Gap** = something needed is missing. **Conflict** = sources disagree; see the decision ID.

**Source short names used below** (full names, filenames and hashes are in [sources.md](sources.md)):

| Short name | Source record | Version |
|---|---|---|
| SRS v7 | Software Requirements Specification, "Version 7 alignment, 10 November 2026" (uploaded file, SHA-256 `9078ce2e...2062`) | Not yet registered in sources.md (D-008) |
| SysComp | System Components list (Buyer Module, Supplier Module tables) (SHA-256 `13376ef8...0593`) | No version stated. Not yet registered (D-008) |
| Manual v5 | Business Rules and Policies Manual BRPM-CAN-001 | File v5; inside v1.15 (D-002) |
| HTA v7 | Hierarchical Task Analysis | File v7; inside v10.0 (D-005) |
| US-AC v7 | User Stories with Acceptance Criteria | File v7; inside Version 8 (D-004) |
| Prio v3 | Prioritization, business implementation | File v3; inside "Canvas Business Steps" v5 (D-003) |
| Charter | Project Charter | File v1; inside Revision 3, Nov 12 2026 (D-001) |
| Context v4 | Project Context (Concept Paper) | File v4; no version inside (D-006) |
| Figma | Figma file `MaqDL8Nk9ToODXvMnTAwMX`: Sticker Sheet pages and the "High-Fidelity Design · (US-AC v5/v6)" page | Guide lists Sticker Sheet v1 and High Fidelity v5. Not yet registered (D-008) |

---

## 1. Background sources (PRD, constitution)

| Source and version | Exact section or ID | Topic | Destination | Feature | Role | Status |
|---|---|---|---|---|---|---|
| Context v4 | Statement of the Problem, General Problem and Solution | Problem and the three modules | PRD.md section 1 | All | Lead | Aligned |
| Context v4 | Specific problems 1 to 6 | Browsing, multi-supplier checkout, tracking, fulfillment exceptions, store setup, admin | PRD.md sections 3 to 5 | All | Lead | Aligned |
| Context v4 | Specific problem 7 (AI-assisted estimation, recommendations, analytics) | AI features | PRD.md section 6 (not in SRS v7 scope) | None | Lead | Aligned, noted as not in scope |
| Context v4 | Project Overview line "BuildHubPH" | Product name | PRD.md section 1 | All | Lead | Conflict (D-006) |
| Charter | Project Summary and Goals | Purpose, market context | PRD.md section 1 | All | Lead | Aligned |
| Charter | Project Scope, System Components A (Buyer 1 to 8), B (Supplier 1 to 8), C (Admin 1 to 6) | Module list | PRD.md sections 4 and 5 | All | Lead | Conflict for messaging, reviews, refunds (D-010) |
| Charter | Project Milestones, Milestone 4 Testing Phase | Test plans, SUS | PRD.md section 8 | All | Lead | Aligned (no target score stated) |
| Charter | Project Organizational Structure | Team roles and advisers | constitution.md section 4 | All | Lead | Pending: SDD role names to confirm (D-015) |
| Charter | Project Authorization | Approver "To Be Determined (TBD)" | sources.md approval status | All | Lead | Gap (D-001) |
| Charter | Development Tools and Technologies | Tools list | architecture.md | All | Backend | Pending. Out of scope for this part |
| Prio v3 | "Release 1 and Release 2 split", sections A (17 components), B, C, D | Release scope | PRD.md sections 4 to 6 | All | Lead | Aligned |
| Prio v3 | "Business steps", steps 1 to 8 | Main journeys | PRD.md section 3 | All | Lead | Aligned |
| Prio v3 | Section E "Conflicts to settle for Release 1", C1 to C10 | Stack vs rules conflicts | decisions.md D-016 | Several | Lead, Backend | Conflict (D-016) |
| SRS v7 | User Requirements table (Buyer, Supplier, System Administrator) | Users | PRD.md section 2 | All | Lead | Aligned |
| SRS v7 | Functional Requirements table, Release line under each FR-SC id | Release scope per subcomponent | PRD.md sections 4 and 5 | All | Lead | Aligned |
| SRS v7 | Revision Notes, "Comparison baseline and source precedence" | SRS aligned to US-AC v7 (inside v8) and Manual v5 (v1.15) | constitution.md section 1, rule 5 | All | Lead | Aligned |
| SRS v7 | Revision Notes, "Pending decisions and evidence" | Open items | PRD.md section 7; decisions.md | Several | Lead | Pending |
| Manual v5 | P3.2 Releases (labels a to f) | Release label meanings | PRD.md section 5; decisions.md D-013 | All | Lead | Aligned |
| Manual v5 | P3.3 Delimitations, P3.4 Limitations | Limits of Release 1 | PRD.md section 6 | All | Lead | Pending full read |
| Guide | 1F Step 1, "Record Buyer–Supplier messaging as pending for R1" | Messaging | PRD.md section 5 | B6.1, S8.1 and others | Lead | Conflict (D-009) |

## 2. Behavior sources mapped to frontend design specs (this user's part)

One row per design spec. SRS ids and step ranges are from the SRS v7 functional requirements table. HTA goals are those whose "Acceptance criteria" notes cite the same user story. AC ranges are the ones in each design spec header and were all found in US-AC v7 (see traceability.md).

| No. | SRS v7 | HTA v7 goal | US-AC v7 story | Manual v5 rules | Design spec | Role | Status |
|---|---|---|---|---|---|---|---|
| B1.1 | FR-SC-B-001, FRS-B-001 to 008 | B1 | US-B-001 | See "Business rules." line of the HTA goal | [B1.1](../../specs/B1.1-buyer-registration/design-spec.md) | Frontend | Aligned; gaps in style-guide Part C |
| B1.2 | FR-SC-B-002, FRS-B-009 to 014 | B2 | US-B-002 | See "Business rules." line of the HTA goal | [B1.2](../../specs/B1.2-login-and-email-code-verification/design-spec.md) | Frontend | Aligned; gaps |
| B1.3 | FR-SC-B-004, FRS-B-017 to 022 | B3 | US-B-003 | See "Business rules." line of the HTA goal | [B1.3](../../specs/B1.3-forgot-and-reset-password/design-spec.md) | Frontend | Aligned; gaps |
| B1.4 | FR-SC-B-005, FRS-B-023 to 024 | B4 | US-B-004 | See "Business rules." line of the HTA goal | [B1.4](../../specs/B1.4-logout/design-spec.md) | Frontend | Aligned; gaps |
| B1.5 | FR-SC-B-006, FRS-B-025 to 030 | B15 | US-B-005 (profile, address, password parts) | See "Business rules." line of the HTA goal | [B1.5](../../specs/B1.5-profile-addresses-and-password-changes/design-spec.md) | Frontend | Aligned; gaps |
| B2.1 | FR-SC-B-009, FRS-B-036 to 039 | B5 | US-B-006 | See "Business rules." line of the HTA goal | [B2.1](../../specs/B2.1-product-search-and-browsing/design-spec.md) | Frontend | Aligned; gaps |
| B2.2 | FR-SC-B-010, FRS-B-040 to 042 | B5 | US-B-007 | See "Business rules." line of the HTA goal | [B2.2](../../specs/B2.2-product-filtering-and-sorting/design-spec.md) | Frontend | Aligned; gaps |
| B2.3 | FR-SC-B-011, FRS-B-043 to 045 | B6 | US-B-008 | See "Business rules." line of the HTA goal | [B2.3](../../specs/B2.3-supplier-store-browsing/design-spec.md) | Frontend | Aligned; gaps |
| B3.1 | FR-SC-B-013, FRS-B-047 to 049 | B7 | US-B-009, US-B-011 (US-B-010, US-B-012 have no frames) | See "Business rules." line of the HTA goal | [B3.1](../../specs/B3.1-product-details-price-and-availability/design-spec.md) | Frontend | Aligned; gaps |
| B4.1 | FR-SC-B-015, FRS-B-052 to 056 | B8 | US-B-014 | See "Business rules." line of the HTA goal | [B4.1](../../specs/B4.1-add-product-and-view-cart/design-spec.md) | Frontend | Aligned; gaps |
| B4.2 | FR-SC-B-016, FRS-B-057 to 059 | B8 | US-B-015 | See "Business rules." line of the HTA goal | [B4.2](../../specs/B4.2-quantity-removal-and-fulfillment-choice/design-spec.md) | Frontend | Aligned; gaps |
| B4.3 | FR-SC-B-017, FRS-B-060 to 063 | B9 | US-B-016 | See "Business rules." line of the HTA goal | [B4.3](../../specs/B4.3-delivery-information/design-spec.md) | Frontend | Aligned; gaps |
| B4.4 | FR-SC-B-018, FRS-B-064 to 070 | B9 | US-B-017 | See "Business rules." line of the HTA goal | [B4.4](../../specs/B4.4-review-confirm-and-place-orders/design-spec.md) | Frontend | Aligned; gaps |
| B4.5 | FR-SC-B-019, FRS-B-071 to 074 | B9 | US-B-018 | See "Business rules." line of the HTA goal | [B4.5](../../specs/B4.5-cash-payment/design-spec.md) | Frontend | Aligned; gaps |
| B4.6 | FR-SC-B-021, FRS-B-077 to 078 | B9 | US-B-019 | See "Business rules." line of the HTA goal | [B4.6](../../specs/B4.6-order-confirmation/design-spec.md) | Frontend | Aligned; gaps |
| B5.1 | FR-SC-B-022, FRS-B-079 to 084 | B10 | US-B-020 | See "Business rules." line of the HTA goal | [B5.1](../../specs/B5.1-order-and-payment-status/design-spec.md) | Frontend | Aligned; gaps |
| B5.2 | FR-SC-B-023, FRS-B-085 to 090 | B10 | US-B-021 | See "Business rules." line of the HTA goal | [B5.2](../../specs/B5.2-cancellation/design-spec.md) | Frontend | Aligned; one later-release AC in range (D-012) |
| B5.3 | FR-SC-B-024, FRS-B-091 to 094 | B17 | US-B-022 | See "Business rules." line of the HTA goal | [B5.3](../../specs/B5.3-receipt-confirmation-and-automatic-completion/design-spec.md) | Frontend | Aligned; gaps |
| B5.4 | FR-SC-B-025, FRS-B-095 to 098 | B10 (B18 in Plan 0) | US-B-023 | See "Business rules." line of the HTA goal | [B5.4](../../specs/B5.4-fulfillment-updates-and-exceptions/design-spec.md) | Frontend | Aligned; gaps |
| B5.5 | FR-SC-B-027, FRS-B-102 to 103 | B10 | US-B-024 | See "Business rules." line of the HTA goal | [B5.5](../../specs/B5.5-order-history/design-spec.md) | Frontend | Aligned; gaps |
| B6.1 | FR-SC-B-030, FRS-B-110 to 113 | B13 | US-B-030 | See "Business rules." line of the HTA goal | [B6.1](../../specs/B6.1-buyer-notifications/design-spec.md) | Frontend | Aligned; gaps |
| B7.1 | FR-SC-B-031, FRS-B-114 to 120 | B14 | US-B-031 | See "Business rules." line of the HTA goal | [B7.1](../../specs/B7.1-problem-report-submission-and-viewing/design-spec.md) | Frontend | Conflict on Replace / Refund (D-011) |
| S1.1 | FR-SC-S-001, FRS-S-001 to 009 | S1 | US-S-001 | See "Business rules." line of the HTA goal | [S1.1](../../specs/S1.1-supplier-registration/design-spec.md) | Frontend | Aligned; gaps |
| S1.2 | FR-SC-S-004, FRS-S-013 to 017 | S2 | US-S-002 | See "Business rules." line of the HTA goal | [S1.2](../../specs/S1.2-login-and-email-code-verification/design-spec.md) | Frontend | Aligned; landing gap G-01 |
| S1.3 | FR-SC-S-005, FRS-S-018 to 021 | S3 | US-S-003 | See "Business rules." line of the HTA goal | [S1.3](../../specs/S1.3-forgot-and-reset-password/design-spec.md) | Frontend | Aligned; gaps |
| S1.4 | FR-SC-S-006, FRS-S-022 to 023 | S4 | US-S-004 | See "Business rules." line of the HTA goal | [S1.4](../../specs/S1.4-logout/design-spec.md) | Frontend | Aligned; gaps |
| S1.5 | FR-SC-S-007, FRS-S-024 to 027 | S14 | US-S-005 | See "Business rules." line of the HTA goal | [S1.5](../../specs/S1.5-profile-and-password-changes/design-spec.md) | Frontend | Aligned; gaps |
| S2.1 | FR-SC-S-010, FRS-S-033 to 039 | S5 | US-S-006, US-S-007 | See "Business rules." line of the HTA goal | [S2.1](../../specs/S2.1-store-setup-and-publication/design-spec.md) | Frontend | Aligned; gaps |
| S2.2 | FR-SC-S-011, FRS-S-040 to 042 | S5 | US-S-008 | See "Business rules." line of the HTA goal | [S2.2](../../specs/S2.2-cash-payment-settings/design-spec.md) | Frontend | Gap: no screen drawn (G-18) |
| S3.1 | FR-SC-S-026, FRS-S-092 to 096 | S5 | US-S-006 (service area part) | See "Business rules." line of the HTA goal | [S3.1](../../specs/S3.1-delivery-setting-and-capacity/design-spec.md) | Frontend | Aligned; one later-release AC in range (D-012) |
| S4.1 | FR-SC-S-015, FRS-S-056 to 059 | S6 | US-S-012 | See "Business rules." line of the HTA goal | [S4.1](../../specs/S4.1-categories-and-specification/design-spec.md) | Frontend | Aligned; gaps |
| S4.2 | FR-SC-S-013, FRS-S-045 to 051 | S6 | US-S-009 | See "Business rules." line of the HTA goal | [S4.2](../../specs/S4.2-product-creation-and-images/design-spec.md) | Frontend | Aligned; gaps |
| S4.3 | FR-SC-S-014, FRS-S-052 to 055 | S6 | US-S-010, US-S-011 | See "Business rules." line of the HTA goal | [S4.3](../../specs/S4.3-product-changes-and-removal/design-spec.md) | Frontend | Aligned; gaps |
| S4.4 | FR-SC-S-016, FRS-S-060 to 064 | S7 | US-S-013 | See "Business rules." line of the HTA goal | [S4.4](../../specs/S4.4-price-inventory-and-availability/design-spec.md) | Frontend | Aligned; gaps |
| S5.1 | FR-SC-S-018, FRS-S-067 to 069 | S8 | US-S-015 | See "Business rules." line of the HTA goal | [S5.1](../../specs/S5.1-order-visibility/design-spec.md) | Frontend | Aligned; one later-release AC in range (D-012) |
| S5.2 | FR-SC-S-019, FRS-S-070 to 073 | S8 | US-S-016 | See "Business rules." line of the HTA goal | [S5.2](../../specs/S5.2-acceptance-and-decline/design-spec.md) | Frontend | Aligned; gaps |
| S5.3 | FR-SC-S-021, FRS-S-078 to 081 | S9 | US-S-017 (cancellation part) | See "Business rules." line of the HTA goal | [S5.3](../../specs/S5.3-cancellation-request/design-spec.md) | Frontend | Aligned; gaps |
| S5.4 | FR-SC-S-020, FRS-S-074 to 077 | S9 | US-S-017 | See "Business rules." line of the HTA goal | [S5.4](../../specs/S5.4-preparation-and-ready-status/design-spec.md) | Frontend | Aligned; gaps |
| S5.5 | FR-SC-S-022, FRS-S-082 to 085 | S8, S9 | none of its own | See "Business rules." line of the HTA goal | [S5.5](../../specs/S5.5-supplier-failure-records/design-spec.md) | Frontend | Gap: no screen for the count (G-18) |
| S6.1 | FR-SC-S-027, FRS-S-097 to 100 | S9 | US-S-021, US-S-022 | See "Business rules." line of the HTA goal | [S6.1](../../specs/S6.1-dispatch-delivery-and-privacy/design-spec.md) | Frontend | Aligned; gaps |
| S6.2 | FR-SC-S-028, FRS-S-101 to 105 | S9 | US-S-022 | See "Business rules." line of the HTA goal | [S6.2](../../specs/S6.2-failed-delivery-and-redelivery/design-spec.md) | Frontend | Aligned; gaps |
| S6.3 | FR-SC-S-029, FRS-S-106 to 109 | S9 | none of its own (US-S-022 frames) | See "Business rules." line of the HTA goal | [S6.3](../../specs/S6.3-cash-collection/design-spec.md) | Frontend | Aligned; gaps |
| S6.4 | FR-SC-S-030, FRS-S-110 to 112 | S9 | none of its own (US-S-017 frame) | See "Business rules." line of the HTA goal | [S6.4](../../specs/S6.4-pickup-handover-and-expiry/design-spec.md) | Frontend | Aligned; gaps |
| S7.1 | FR-SC-S-023, FRS-S-086 to 087 | S8 | US-S-018 | See "Business rules." line of the HTA goal | [S7.1](../../specs/S7.1-completed-and-previous-orders/design-spec.md) | Frontend | Aligned; gaps |
| S7.2 | FR-SC-S-025, FRS-S-090 to 091 (Testing Only) | none | none | See "Business rules." line of the HTA goal | [S7.2](../../specs/S7.2-timer-testing/design-spec.md) | Frontend | Gap: no screen drawn (G-18) |
| S8.1 | FR-SC-S-034, FRS-S-119 to 122 | S12 | US-S-027 | See "Business rules." line of the HTA goal | [S8.1](../../specs/S8.1-supplier-notifications/design-spec.md) | Frontend | Aligned; two later-release ACs in range (D-012); no entry point (G-02) |
| S9.1 | FR-SC-S-035, FRS-S-123 to 126 | S13 | US-S-028 | See "Business rules." line of the HTA goal | [S9.1](../../specs/S9.1-view-a-problem-report/design-spec.md) | Frontend | Aligned; no entry point (G-04) |

**Note on the Manual column.** Rule IDs are not copied per screen because the HTA lists them per goal, and one goal covers several screens. Use the "Business rules." line in the HTA goal named in column 3. A rule-by-rule check of the Manual against the design specs has not been done yet (Pending). Rule logic belongs to feature spec.md, not the design spec.

**HTA goals with no Release 1 design spec:** B11 and S10 (reviews), B12 and S11 (messaging). They map to SRS subcomponents that are not in Release 1 (FR-SC-B-028, FR-SC-B-029, FR-SC-S-024, FR-SC-S-033).

## 3. Design sources (style guide, navigation)

| Source and version | Exact section or frame | Topic | Destination | Feature | Role | Status |
|---|---|---|---|---|---|---|
| Figma Sticker Sheet | Pages Brand Identity (2093:2), Color System (0:1), Type System (6:2), Grid and Whitespace (2401:2), Iconography (6:3), Button Elements (2013:23), Components (6:4) and the rest listed in style-guide.md section 1 | Tokens, type, spacing, components | style-guide.md Part A | All | Frontend | Aligned; open items in section 11 |
| Figma High-Fidelity page | STORY blocks 2522:15467 (US-B-001) to 2522:15760 (US-S-028); app launch 2522:15768 | Screens and states | Each design-spec.md, section "Pages and Figma frames" or "Screens and states" | All | Frontend | Aligned; gaps in Part C |
| SysComp | Buyer Module and Supplier Module tables (row order) | Feature numbering B1.1 to S9.1 | style-guide.md B0; PRD.md section 4 | All | Frontend | Aligned; small name differences noted in B0 |
| SRS v7 | NFR-SC-009 Navigation (NFRS-020, NFRS-021) | Three selections to main functions | style-guide.md section 8; navigation.md | All | Frontend | Aligned; NFRS-021 counting method Pending Approval in SRS |
| SRS v7 | NFR-SC-010 to NFR-SC-014 (NFRS-022 to NFRS-034) | Error feedback, state names, input kept, action feedback, loading and empty states | style-guide.md section 10 | All | Frontend | Aligned |
| SRS v7 | NFR-SC-015 (NFRS-035, NFRS-036) | Test and simulation labels | style-guide.md section 10, "Test labels" | B1.2, S7.2 | Frontend | Gap: no component drawn (style-guide 11, item 14) |
| SRS v7 | NFR-SC-016 (NFRS-037 to NFRS-039) | Accessibility checks | style-guide.md section 9 | All | Frontend | Aligned; test owner and pass criteria Pending in SRS |
| Privacy Policy Draft v2, Terms and Conditions v2 | Not collected | Policy screens | Registration and Account design specs | B1.1, S1.1, B1.5, S1.5 | Lead with Frontend | Gap: not collected (D-008). Figma has terms and privacy sheets; S1.1 terms text is placeholder |

## 4. Technical sources (out of scope for this part)

| Source | Destination | Role | Status |
|---|---|---|---|
| SRS v7 NFR-SC-001 to NFR-SC-008 (performance), NFR-SC-018 to NFR-SC-033 (security) | architecture.md, security.md, feature tech-spec.md | Backend, Database | Pending. Out of scope for this part |
| System Model v3 (DFD Levels 0 to 3, use cases, ERD, data dictionary) | architecture.md, data.md, tech-spec.md | Backend, Database | Not collected. Out of scope for this part |
| Technology Stack, Component Mapping, Tech-Aligned Prioritization | architecture.md, plan.md, tasks.md | Lead, Backend | Not collected. Out of scope for this part |
| Benchmarking Algorithm and Security Mapping v2, Algorithm Checklist v1, Security Checklist v1 | security.md, tech-spec.md, verification.md | Backend | Not collected. Out of scope for this part |
| Manual v5 Articles I to XII (rule text) | feature spec.md and tech-spec.md | Lead, Backend, Database | Pending. Rule logic is out of scope for this part |
