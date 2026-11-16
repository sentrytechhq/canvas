## B4.6 Order Confirmation

| Item | Value |
|---|---|
| SRS | FR-SC-B-021 |
| User story | US-B-019 Receive Order Confirmation |
| Acceptance criteria | AC-B-141 to AC-B-143 (labels also show AC-B-140, AC-B-112, AC-B-116) |
| Figma block | STORY US-B-019 [2522:15557](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15557) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-09 Order confirmation | Default | [2513:17817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17817) | "Thank you, your order was placed" · "Pay in cash when it arrives. The seller will confirm it soon."; one card per supplier (order number, items, delivery fee, supplier total); Payment | AC-B-143 |
| SCR-B-09 | None created | [2513:17987](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-17987) | "Your orders were not placed" · "None of your orders were created. Your cart is unchanged and nothing was charged." | AC-B-141 |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Order cards | "Order CN-10241" etc. (sample numbers) |
| Buttons | Not read from the frame. Add: view orders, continue shopping (to be confirmed). |

### 3. Navigation

```
SCR-B-07 --Place order--> SCR-B-09 Default --> SCR-B-10 Orders list / SCR-B-02
SCR-B-09 None created --> SCR-B-05 Cart
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Screen says "This is an order summary, not an official receipt" only in the note, not on screen. | Figma note |
| 2 | Buttons under the summary were not read; confirm them. | Figma |
| 3 | None created frame says "Something went wrong"; no retry action named. | AC-B-141 |

## B5. Order Management

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
