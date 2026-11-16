## B7.1 Problem Report Submission and Viewing

| Item | Value |
|---|---|
| SRS | FR-SC-B-031 (FR-SC-B-032 Resolution and Returns is Future Build) |
| User story | US-B-031 Report a Problem with a Delivered Order |
| Acceptance criteria | AC-B-201, AC-B-202, AC-B-204 to AC-B-207, AC-B-210 |
| Figma block | STORY US-B-031 [2522:15617](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15617) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-11 | Report a problem form entry | [2513:18711](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18711) | Order details with "Report a problem" | AC-B-202 |
| SCR-C-08 Report a problem | Default | [2513:21019](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21019) | "Tell us what went wrong"; Order and item; notice "Change of mind is not covered"; reason, description, photos; Preferred outcome (request) | AC-B-201 |
| SCR-C-08 | Order not received | [2728:272](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2728-272) | Same form; note "Your order still completes on its own" | AC-B-210 |
| SCR-C-08 | Required field missing | [2513:21056](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21056) | Errors under category and description | none |
| SCR-C-08 | Submitted | [2513:21094](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21094) | "We recorded your report" · "Report RP-20318"; status Submitted; "In the first build, reports are recorded only." | AC-B-206 |
| SCR-C-08 | Window closed | [2513:21122](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21122) | "Reporting window closed" and Canvas team contact placeholder | AC-B-205 |
| SCR-C-08 | Report statuses | [2513:21141](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21141) | "Your reports" list, each Submitted | AC-B-207 |
| SCR-B-11 | Problem report open | [2513:20281](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20281) | "Report RP-20318 · Submitted" with "View report" | AC-B-204 |
| SCR-B-11 | Delivered over 60 days ago | [2513:20103](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20103) | Report a problem not offered | AC-B-205 |

### 2. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Report answered | [2513:20374](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20374) | AC-B-203 |

### 3. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Order and item | Read-only card | item name, quantity, order number |
| Reason | `Form / Dropdown` | category list (values not read) |
| Description | `Form / Text area` | description |
| Photos | `Form / File upload` | photos |
| Preferred outcome | `Form / Radio card` | Replace · Refund (a request only) |
| Submit | Primary | send report (label not read) |

### 4. Navigation

```
SCR-B-11 --Report a problem--> SCR-C-08 --Submit--> SCR-C-08 Submitted --> SCR-B-11
SCR-B-11 --View report--> report view ; Account/Orders -> "Your reports" list
```

### 5. Messages on screen

| Case | Text |
|---|---|
| Not covered | "Change of mind is not covered" · "Report a problem only if the item is wrong, missing or damaged (within 7 days of delivery) or has a defect (within 60 days)…" |
| Submitted | "We recorded your report" · "Your report is recorded with status Submitted." · "In the first build, reports are recorded only." |
| Closed | "Reporting window closed" · "For complaints, contact the Canvas team: [contact to be set, U-04]." |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Contact for complaints is still a placeholder "[contact to be set, U-04]". | Figma |
| 2 | Preferred outcome Replace / Refund is shown but replacement and refund are Release 2. | SRS v7 |
| 3 | Dropdown values, Submit label and required-field error text not read. | Figma |
| 4 | Several frames mention "You can also message the supplier" and "Message supplier"; messaging is Future Release. | SRS v7 |
| 5 | Window text differs from older notes (7 days vs 60 days). Check final wording. | AC-B-205 |


---

## S1. Login and Registration (Supplier)

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
