# Source register (sources.md)

Shared register of CANVAS source documents, set up per the CANVAS v9 SDD Main Guide (Phase 1, "Register the source collection in sources.md").

Status labels describe the record only. They do not approve a document. "Collected" means the file was received and converted to a Markdown copy in `sdd-docs/sources/`; it has not yet been read for alignment. Approval status is filled only from what the file itself says.

Last updated: Nov 16, 2026.

## Registered sources

| Source record | Exact filename (as uploaded) | Version and date | Location | Owner | Approval status | Intended use | Review status |
|---|---|---|---|---|---|---|---|
| Business Rule and Policies Manual (guide: v5) | `Canvas Business Rules and Policies Manual-v5.7.11.2026 3.docx` | Filename: v5, 7.11.2026. Inside: Version 1.15, Nov 3, 2026 (page header says v1.8) | Markdown copy: `sdd-docs/sources/business-rules-and-policies-manual-v5.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft (Document Control: Status Draft; Reviewed By Pending; Approved By Pending) | Behavior | Collected |
| Prioritization, business implementation (guide: v3) | `Prioritization v3 1.docx` | Filename: v3, no date. Inside: "Canvas Business Steps (Homeowner and Seller, 7 steps)", Draft, Nov 7, 2026 (v5) | Markdown copy: `sdd-docs/sources/prioritization-business-v3.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft (as stated inside) | Behavior | Collected |
| Project Context (guide: v4) | `Draft Project Context Concept Paper-v4.7.11.2026 1.docx` | Filename: v4, 7.11.2026. Inside: no version or date stated | Markdown copy: `sdd-docs/sources/project-context-v4.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft (per filename only) | Background | Collected |
| User Stories with Acceptance Criteria (guide: v7) | `Draft User Stories with Acceptance Criteria-v7.7.11.2026.xlsx` | Filename: v7, 7.11.2026. Inside (Admin sheet): "Version 8 (from frozen v7, 03.11.2026) ... Updated 07.11.2026" | Markdown copy: `sdd-docs/sources/user-stories-acceptance-criteria-v7.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft (per filename); "frozen v7" is mentioned inside, no approval evidence seen | Behavior | Collected |
| Project Charter (guide: v7) | `Draft Project Charter-v1.27.08.2026 1.docx` | Filename: v1, 27.08.2026. Inside: Revision Number 3, Nov 12, 2026 | Markdown copy: `sdd-docs/sources/project-charter-v1.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft (per filename); Project Authorization approver is "To Be Determined (TBD)" | Background | Collected. **Gap: version mismatch, see below** |
| Hierarchical Task Analysis (guide: v7) | `Hierarchical Task Analysis-v7.7.11.2026.docx` | Filename: v7, 7.11.2026. Inside: Version 10.0 (process order), Nov 7, 2026 | Markdown copy: `sdd-docs/sources/hierarchical-task-analysis-v7.md`. Original: uploaded to the project chat, Nov 16, 2026 | To fill | Draft for review (as stated inside) | Behavior | Collected |

## Version gaps to resolve

These are recorded as found. Nothing was changed in the sources.

1. **Project Charter.** The SDD guide v9 lists the Charter as v7. The uploaded file is named v1 (27.08.2026), and inside it says Revision Number 3, dated Nov 12, 2026. Which one is the baseline needs a decision (decisions.md).
2. **Filename version vs inside version.** Several files carry one version in the filename and another inside:
   - Manual: filename v5; Document Control Version 1.15; page header v1.8.
   - Prioritization: filename v3; inside "(v5)", titled "Canvas Business Steps".
   - User Stories: filename v7; Admin sheet says Version 8 (from frozen v7).
   - HTA: filename v7; inside Version 10.0.
3. **Product name.** The Project Context overview line says "BuildHubPH: Construction Supply Ordering Application"; its last line and the other files say "Canvas". A threaded comment in the User Stories file (cell C7) also asks whether all "BuildHubPH" mentions should change.

## Not yet registered

The earlier collection status for the remaining inventory is historical. The current backend review identifies the uploaded SRS, TSA Parts A-C, policy drafts, activity guides, checklists and benchmarking resources in [decision.md](decision.md#2-source-key); their full per-source registration is still to be reconciled. Do not interpret an incomplete register as proof that these resources were not supplied.

## System Modeling package preserved 18 November 2026

| Source | Version/location | Review and approval status |
|---|---|---|
| CANVAS_System_Modeling(1).zip | Supplied package containing System_Model_v2.16.11.2026.pdf; preserved extracted contents in [sources/system-modeling/](sources/system-modeling/README.md). Exact uploaded ZIP identity is recorded in decision.md. | Markdown and PDF reviewed for backend planning; diagram contact sheet inspected. Source qualifications and C/P decisions remain visible; this does not assert a complete connector-by-connector visual audit or implementation approval. |

The package includes six Markdown files, 16 diagram PNGs, 16 SVG renditions, one contact sheet, the original draw.io and PDF. Files are preserved without content edits; relative paths remain intact. The guide's older System Model v3 collection label is not evidence that this supplied v2 PDF is a different approved version. Reconcile the version explicitly under C28.
