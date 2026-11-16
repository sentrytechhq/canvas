## S6.1 Dispatch Delivery and Privacy

| Item | Value |
|---|---|
| SRS | FR-SC-S-027 |
| User story | US-S-021 View Delivery Information; US-S-022 Update Delivery Status |
| Acceptance criteria | AC-S-100, AC-S-126 to AC-S-129, AC-S-138 |
| Figma block | STORY US-S-021 [2522:15725](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15725), STORY US-S-022 [2522:15730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15730) |

### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Out for delivery (COD) | [2513:23661](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23661) | Order has left the store; supplier records cash and can mark Delivered | AC-S-138, AC-S-097 |
| Delivered | [2513:23730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23730) | "Delivered Oct 14, 3:10 PM. The buyer will confirm receipt." No proof of delivery is asked | AC-S-129 |
| After completion | [2513:24392](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24392) | Buyer phone and address hidden | AC-S-127, AC-S-100 |

### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The "phone and address hidden" state shows the same tracker; the hiding is not visible in the text read. | AC-S-127 |
| 2 | Mark delivered and Out for delivery button labels not read. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
