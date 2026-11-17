## B5.3 Receipt Confirmation and Automatic Completion

| Item | Value |
|---|---|
| SRS | FR-SC-B-024 |
| User story | US-B-022 Confirm Receipt of Delivered Order |
| Acceptance criteria | AC-B-159 to AC-B-162 |
| Figma block | STORY US-B-022 [2522:15572](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15572) |

### 1. Screens and states (all on SCR-B-11)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Delivered | [2513:19810](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19810) | "Your order was delivered" · "Please confirm that you received it." Question card with confirm button and "Report a problem" | AC-B-159 |
| Awaiting buyer confirmation (report submitted) | [2513:19904](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19904) | "Problem report recorded"; completion date shown; "Report RP-20318 · Submitted" with "View report" | AC-B-161 |
| Completed after report | [2513:20004](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20004) | "Order Completed"; report stays Submitted | AC-B-162 |
| Completed | [2513:20467](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20467) | "You confirmed that you received this order on Oct 15. You can report a problem until Oct 21 (7 days) or Dec 13…" | AC-B-160 |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Confirm receipt | Primary in the question card (label not read; confirm) |
| Report a problem | Link or Secondary button (opens B7.1 form) |
| View report | Link |

### 3. Navigation

```
SCR-B-11 Delivered --confirm--> SCR-B-11 Completed
SCR-B-11 --Report a problem--> SCR-C-08 (B7.1) --Submit--> SCR-B-11 Awaiting buyer confirmation
```

### 4. Messages on screen

| Case | Text |
|---|---|
| Delivered | "Did you receive your order?" · "ABC Hardware Store marked it Delivered on Oct 14, 3:10 PM. Confirm that you received it, or report a problem." |
| Report recorded | "Problem report recorded" · "This order now completes automatically on Oct 21, 3:10 PM (7 days after delivery) unless you confirm earlier." |
| Completed | "Order Completed" |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note still says "completes after 72 hours" next to 7 days. Decision 17 Nov 2026: the app keeps the frozen rule, 7 days (168 hours) after a Submitted report (BR-101); nothing changes in the app. Figma text edited 17 Nov 2026 (72 hours changed to 7 days on 2513:19808, 2513:19816, 2513:20465, 2513:18717, 2513:19902 and the matching copies 2517:14689, 2517:14697, 2517:14784); the 72-hour redelivery and pickup texts are other rules and were not touched. Dates on screen are samples. | AC-B-161 |
| 2 | Delivered question card: confirm button label not read. | Figma |
| 3 | Completed text cuts at "or Dec 13"; check the full wording. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
