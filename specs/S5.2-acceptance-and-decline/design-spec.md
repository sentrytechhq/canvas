## S5.2 Acceptance and Decline

| Item | Value |
|---|---|
| SRS | FR-SC-S-019 |
| User story | US-S-016 Confirm or Decline Order |
| Acceptance criteria | AC-S-101 to AC-S-106, AC-S-108 |
| Figma block | STORY US-S-016 [2522:15700](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15700) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-08 Order details | Confirmed | [2513:23593](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23593) | Order accepted; tracker moves to Accepted | AC-S-101 |
| SCR-S-08 | Two buyers, last stock | [2513:23853](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23853) | "Not enough stock" notice; option to decline as out of stock | AC-S-103 |
| SCR-S-08 | Decline reason | [2513:24078](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24078) | Decline shown with a reason | none |
| SCR-S-08 | Status changed elsewhere (auto-cancel) | [2513:24952](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24952) | "Cancelled automatically · No answer within 24 hours" | AC-S-106 |
| SCR-S-09 Decline order | Default | [2513:25013](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25013) | Order summary; Reason field; "No payment taken · This cash on delivery order was not paid. The buyer will see your reason." | AC-S-102 |
| SCR-S-09 | Reason list open | [2513:25071](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25071) | Out of stock · Cannot deliver · Cannot meet the ready-by date · Other | AC-S-102 |
| SCR-S-09 | Reason missing | [2513:25109](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25109) | Error under Reason | AC-S-104 |
| SCR-S-09 | Other needs a note | [2513:25138](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25138) | Note field required | none |
| SCR-S-09 | No longer Pending | [2513:25168](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25168) | "Order is no longer Awaiting Acceptance" · "It was already accepted, so it can’t be declined now. Current status: Accepted." | AC-S-105 |
| SCR-S-09 | Confirm dialog | [2513:25204](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25204) | "Decline this order?" · "The buyer will see your reason. This cannot be undone." | none |

### 2. Navigation

```
SCR-S-08 Pending --Accept--> SCR-S-08 Confirmed
SCR-S-08 Pending --Decline--> SCR-S-09 --pick reason--> Confirm dialog --confirm--> SCR-S-07 Declined tab
```

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Reason list on screen includes "Cannot meet the ready-by date"; the note lists out of stock, cannot deliver, other. | Figma [2513:25071](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25071) |
| 2 | Accept button label and any accept confirm not read. | Figma |
| 3 | A 24-hour countdown for the supplier is described but its on-screen text was not read. | AC-S-093 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
