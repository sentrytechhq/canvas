## S6.2 Failed Delivery and Redelivery

| Item | Value |
|---|---|
| SRS | FR-SC-S-028 |
| User story | US-S-022 Update Delivery Status |
| Acceptance criteria | AC-S-130, AC-S-131, AC-S-134 to AC-S-136, AC-S-138 |
| Figma block | STORY US-S-022 [2522:15730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15730) |

### 1. Screens and states (SCR-S-08)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Failed delivery attempt | [2513:24587](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24587) | "First delivery attempt failed" · reason and time recorded; one more attempt within 72 hours; order stays Out for delivery | AC-S-130 |
| Record failed attempt · Reason (sheet) | [2732:6](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2732-6) | Bottom sheet "Record failed attempt"; reasons grouped BUYER SIDE and SUPPLIER SIDE; "Buyer refused the order? Use Buyer refused instead." | AC-S-130, AC-S-134 |
| Record buyer refusal | [2513:24659](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24659) | "Buyer refused the order"; REASON field; order is cancelled at once | AC-S-131 |
| Order cancelled · Buyer refused delivery | [2513:24738](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-24738) | "Order cancelled: buyer refused delivery"; Goods back in store action | AC-S-131, AC-S-119 |
| Goods back in store | [2732:229](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2732-229) | "Goods back in store"; tick the lines to add back to stock | AC-S-119 |

### 2. Navigation

```
SCR-S-08 Out for delivery --Record failed attempt--> reason sheet --save--> Failed delivery attempt
reason sheet --Buyer refused--> Record buyer refusal --> Order cancelled --Goods back in store--> Goods back in store
```

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Sheet button labels and the full reason list not read. | AC-S-134 |
| 2 | A second failed attempt result is not drawn. | AC-S-130 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
