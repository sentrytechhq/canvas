## B5.5 Order History

| Item | Value |
|---|---|
| SRS | FR-SC-B-027 |
| User story | US-B-024 View Order History and Previous Order Details |
| Acceptance criteria | AC-B-176 to AC-B-178 |
| Figma block | STORY US-B-024 [2522:15582](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15582) |

### 1. Screens and states (SCR-B-10 Orders)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Empty tab | [2513:18116](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18116) | `Feedback / Empty state` Orders: "No orders yet" · "Orders you place will show here." with Browse products | AC-B-178 |
| Loading | [2513:18130](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18130) | Grey blocks in place of cards | none |
| Cannot load | [2513:18144](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18144) | Error with Try again; no order lost | none |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Browse products | Primary in empty state |
| Try again | Primary in cannot-load state |
| Order cards and tabs | as B5.1 |

### 3. Navigation

```
SCR-B-10 --card--> SCR-B-11 ; Empty --Browse products--> SCR-B-02
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Loading and Cannot load frames have no AC label. | NFRS-033 |
| 2 | Default Orders list with several statuses is on B5.1; no state shows an old completed order beyond the card. | AC-B-176 |
| 3 | "Previous order details" for old orders reuse SCR-B-11. | AC-B-177 |

## B6. Notification Management

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
