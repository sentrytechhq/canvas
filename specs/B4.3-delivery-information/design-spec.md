## B4.3 Delivery Information

| Item | Value |
|---|---|
| SRS | FR-SC-B-017 |
| User story | US-B-016 Enter Delivery Information |
| Acceptance criteria | AC-B-096 to AC-B-101 |
| Figma block | STORY US-B-016 [2522:15542](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15542) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-06 Delivery information | Default | [2513:16570](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16570) | Step bar (Checkout active); "One address for all supplier orders."; Recipient (name and mobile from account); Delivery address; Lead time and ready-by per supplier | AC-B-096 |
| SCR-B-06 | Required field missing | [2513:16664](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16664) | Errors under street and number, and province | AC-B-097 |
| SCR-B-06 | Supplier out of reach | [2513:16709](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16709) | Notice "Supplier out of reach" with Remove items or Pickup only | AC-B-098 |
| SCR-B-06 | Multi-supplier cart | [2513:16762](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16762) | Each supplier shows its own lead time and ready-by date | AC-B-099 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Recipient | Read-only card | "Juan Dela Cruz · +63 917 123 4567" · "From your account. The supplier uses this to contact you." |
| Delivery address | Address card with saved-address picker; province and city from a fixed list | "Delivery address" |
| Lead time line | Text per supplier | "Lead time 2 days · ready by about Wed, Oct 14" |
| Continue | Primary in action bar | to Review and pay |

### 3. Navigation

```
SCR-B-05 --Place order--> SCR-B-06 --Continue--> SCR-B-07 Review and pay (B4.4)
SCR-B-06 address row --> saved addresses / Find address (B1.5)
```

### 4. Messages on screen

| Case | Text |
|---|---|
| Intro | "One address for all supplier orders." |
| No slots | "Delivery is by lead time; there are no delivery slots. The ready-by date counts from when the supplier accepts" |
| Out of reach | "ABC Hardware Store does not deliver to this address. Remove its items or choose Pickup only." |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Checkout stays address-only: no recipient fields (decision of 03.11). Frame still shows a Recipient card; confirm it is read-only. | Decision 03.11 |
| 2 | Required-field error texts are in the frame but were not read here; copy them from Figma into the build. | AC-B-097 |
| 3 | No loading or connection state for this screen. | NFRS-033 |
| 4 | Supplier out of reach is marked "safety net only". | AC-B-098 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
