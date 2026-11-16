## S5.4 Preparation and Ready Status

| Item | Value |
|---|---|
| SRS | FR-SC-S-020 |
| User story | US-S-017 Update Order Status |
| Acceptance criteria | AC-S-109 to AC-S-111, AC-S-117 |
| Figma block | STORY US-S-017 [2522:15705](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15705) |

### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Ready for delivery / Out for Delivery (COD) | [2516:12173](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2516-12173) | Order packed at the store; supplier selects Out for delivery when it leaves | AC-S-109 |
| Status changed elsewhere | [2513:23796](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23796) | "Action not done" · "This order was cancelled by the buyer, so it can no longer be accepted. Only valid actions…" | AC-S-110 |
| Pickup ready | [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) | "Hand over after payment" · "Hand over the goods only after you collect the full amount due and record it."; Ready for pickup; "Collect within 7 days from Ready for pickup"; "Cash on pickup" | AC-S-112 |

### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The tracker on SCR-S-08 shows both Out for delivery and Delivered steps; Release 1 names are Awaiting Acceptance, Accepted, Ready for delivery, Out for delivery, Awaiting buyer confirmation, Completed. | NFRS-024 |
| 2 | Frame names say "Out for Delivery (COD)" for a pickup frame; rename. | Figma [2513:24881](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24881) |
| 3 | Ready for delivery / pickup action buttons not read. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
