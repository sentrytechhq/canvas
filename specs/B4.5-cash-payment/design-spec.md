## B4.5 Cash Payment

| Item | Value |
|---|---|
| SRS | FR-SC-B-019 |
| User story | US-B-018 Payment Process (no frames of its own) |
| Acceptance criteria | AC-B-112, AC-B-113, AC-B-119, AC-B-122, AC-B-137 |
| Figma block | STORY US-B-018 [2522:15552](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15552) has no states; cash screens live in B4.4 and B4.6 |

### 1. Screens

| Screen | Where | Frame | Cash content |
|---|---|---|---|
| SCR-B-07 Default | B4.4 | [2513:16816](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16816) | "Payment method" · "Cash only" · "Cash on delivery"; "Prepare the exact cash amount" per supplier |
| SCR-B-07 Pickup order | B4.4 | [2513:16899](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16899) | "Cash on pickup" · "Pay at the store before you collect." · "Prepare the exact cash: ₱8,800.00." |
| SCR-B-09 Order confirmation | B4.6 | [2513:17817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17817) | Payment row; cash orders Unpaid |
| SCR-B-11 Order details | B5.1 | see B5.1 | "You pay in cash when the order arrives." |

### 2. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No payment selection control: payment is fixed text "Cash only". Fine for Release 1. | SRS FR-SC-B-019 |
| 2 | Online payment (FR-SC-B-020) and its AC-B-111, AC-B-118, AC-B-120 to AC-B-140 are Live Payment (Schedule Pending); no frames needed. | SRS v7 |
| 3 | The Figma Payment status component values (Paid, Failed, Refund…) are not used in Release 1. | Part A 11 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
