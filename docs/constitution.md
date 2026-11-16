# Canvas Constitution (shared development rules)

| Item | Value |
|---|---|
| File | docs/constitution.md |
| Owner | Project Lead (per CANVAS v9 SDD Main Guide, Phase 1, section 1A) |
| Status | Draft for review, 16 November 2026. Not approved. Not pushed to the repository. |
| What this file is | The rules every feature follows, who owns which document, how the team coordinates and reviews, and links to the other conventions. |
| This user's part | Frontend only. Rules for backend, API and database are listed in section 7 only as reference and are out of scope for this part. |

---

## 1. Source rules

1. **No document silently overrides another.** When two sources disagree, record both passages in [decisions.md](baseline/decisions.md) and wait for a decision. Do not pick one quietly (guide, "How sources govern decisions").
2. **A newer filename does not prove approval.** Approval is claimed only with evidence (a signature, a dated decision, or a recorded approval). See [sources.md](baseline/sources.md).
3. **Never invent IDs, versions, limits, fields, endpoints or approvals.** Use only IDs that exist in the sources (US, AC, BR, FR, FR-SC, FRS, NFR-SC, NFRS, SCR, Figma frame ids). If something is missing, write "To confirm" and add a decision row.
4. **The PRD summarizes; it does not change requirements.** The SRS, the Manual and the US-AC stay the place where behavior is defined.
5. **Behavior reference.** The design specs use SRS v7 (alignment of 10 November 2026) and the US-AC file v7 (inside Version 8, costing removed, 07.11.2026). The SRS states it was aligned to these same US-AC and Manual files. Its formal baseline status still has to be recorded (decision D-008).
6. **Release labels are copied, not renamed.** Use the label the source gives (for example "1st Sem (To Implement)", "Future Release (Not Scheduled)", "Candidate for Release 2"). How these map to the team's "Release 2" is decision D-013.
7. **Word copies are not updated** unless the user asks. Markdown copies in `sources/` follow the original file; if they differ, the original wins.

## 2. Scope rules for Release 1

1. Build only what is labelled for Release 1 (1st Semester) in SRS v7. The list is in [PRD.md](PRD.md), section 4.
2. Cash only: cash on delivery and cash on pickup. No online payment screens.
3. Project Costing is removed. No costing screens, links or banners.
4. Do not build Release 2 or later items even when Figma still draws them: Messages tab, "Message supplier", "Flag it", ratings, Download my data, Delete account, refund and replacement flows (navigation.md G-21). The Replace or Refund preference on the problem report is an open question (decision D-011).
5. Admin functions are 2nd Semester. No admin screens in the mobile app.
6. Test aids (labelled test data, timer fast-forward, simulated codes) must carry a visible test label (SRS NFR-SC-015; Manual BR-117, BR-118).

## 3. Frontend rules (this user's part)

1. **Design source.** Look and components come from the Figma Sticker Sheet; screens come from the High-Fidelity page. Both are in Figma file `MaqDL8Nk9ToODXvMnTAwMX`. Details: [style-guide.md](style-guide.md), Part A.
2. **Design specs hold no logic.** A design spec lists pages, frames, fields, buttons, navigation, interactions, on-screen messages and UI states. It does not hold business rules, server behavior or API contracts. AC and SRS IDs appear only as references.
3. **One numbering.** Feature numbers follow the System Components list (B1.1 to B7.1, S1.1 to S9.1), with the SRS FR-SC id next to each ([style-guide.md](style-guide.md), B0). The guide's example folder name `specs/001-...` differs; see decision D-014.
4. **Same name for the same state everywhere** (SRS NFRS-024). Status names are an open item (navigation.md G-20).
5. **Every screen has its states:** loading, empty, error, no connection, disabled and submitting, as set in [style-guide.md](style-guide.md) section 10 (SRS NFR-SC-010 to NFR-SC-014).
6. **Accessibility checks** follow [style-guide.md](style-guide.md) section 9 (SRS NFR-SC-016). WCAG 2.2 AA is the reference, without claiming full conformance.
7. **Navigation** follows [navigation.md](navigation.md): role split after sign in, bottom bars on tab roots only, sheets and dialogs are components, not routes.
8. **Reuse the existing app.** Extend `mobile/src/constants/theme.ts` and existing components where they fit, instead of adding a second theme system (guide, "Shared convention contents"). The repository was last inspected on 14 November 2026 (guide); recheck before building.
9. **Mocks are labelled.** Until the API contract is agreed, screens run on mock responses that are named as mocks (guide, Phase 2 and "Five-phase overview").
10. **Do not invent a consent or acceptance step** just because a policy exists. Show only what the SRS, US-AC and Figma require (guide, 1B).

## 4. Roles and document ownership

From the guide (Roles; Phase 1 sections 1A to 1D). The Charter's "Project Organizational Structure" lists the team members and their primary roles; who fills each SDD role below is to be confirmed by the Lead (open question in decisions.md, D-015).

| Role | Owns | Status in this draft set |
|---|---|---|
| Project Lead / Full-Stack Coordinator | docs/PRD.md, docs/constitution.md, docs/baseline/sources.md, source-alignment.md, decisions.md, traceability.md; per feature spec.md, plan.md, and the start of tasks.md and verification.md | Baseline drafts written (this set). Feature spec.md, plan.md, tasks.md, verification.md not started. |
| Frontend Developer | docs/style-guide.md, docs/navigation.md, per feature design-spec.md | Written, awaiting review |
| Backend Developer | docs/architecture.md, docs/security.md, per feature tech-spec.md (API sections) | Not written. Out of scope for this part. |
| Database Developer | docs/data.md, per feature tech-spec.md (database sections) | Not written. Out of scope for this part. |

Everyone does not need to co-write every file. Each developer gives the Lead their rows for source-alignment.md, traceability.md, tasks.md and verification.md.

## 5. Coordination points

Coordinate only where work meets (guide, 1E):

| Review | Who | Done when |
|---|---|---|
| Scope and acceptance | Lead with the affected developer | Feature behavior follows approved sources |
| Screens and API | Frontend + Backend | Each screen action has an agreed request and response, and a UI recovery for each error |
| API and database | Backend + Database | Operations and stored results match |
| Architecture and security | Document owner with the affected role | Boundaries and controls agree |
| Files, dependencies, evidence | Lead with task owners | Exact files assigned; planned checks and blockers visible |

Frontend hands Backend a list of screen actions with inputs, expected results and the UI recovery for each failure (guide, 1B). This list is not written yet; it comes after the design specs are approved.

## 6. Review, approval and Git

1. **Nothing is pushed or committed to the repository without the user's approval.** These drafts live in the project folder `sdd-docs/` until then.
2. When approved, the guide's branch for the documentation foundation is `docs/sdd-foundation`, created from `main` with a clean working tree (guide, 1F, Step 1). The repository path in the guide is `C:\Users\Raizen\canvas`.
3. Do not discard anyone's local changes to follow the guide. Check `git status` first.
4. Each change to a shared document is reviewed by its owner. A decision that changes behavior is recorded in decisions.md before dependent work starts. Independent work can continue.
5. Checks are recorded in feature verification.md: planned checks now, actual results later, with environment and commit.

## 7. Backend and database conventions (reference only, out of scope for this part)

The guide lists these for feature plans. They belong to the Backend and Database Developers and are listed here only so the frontend knows what it must not do itself:

- Route protected business data and private-file access through Express, as the approved architecture says.
- Enforce active session, Canvas verification, role and ownership on the server, not in the app.
- Supabase Auth manages passwords and sessions; no separate password table.
- Keep privileged credentials server-side and out of Git.
- Store money as integer centavos and timestamps in UTC; use Asia/Manila for calendar-day rules.
- Make stock and other critical changes transactional and safe under retries.
- Track reviewed SQL changes, constraints and access controls.

For the frontend this means: never put secrets in `mobile/`, never decide permissions in the app alone, and show server results as the API returns them.

## 8. Links

- [PRD.md](PRD.md)
- [style-guide.md](style-guide.md) and [navigation.md](navigation.md)
- [baseline/sources.md](baseline/sources.md), [baseline/source-alignment.md](baseline/source-alignment.md), [baseline/decisions.md](baseline/decisions.md), [baseline/traceability.md](baseline/traceability.md)
- architecture.md, security.md, data.md: not written yet (Backend and Database)
