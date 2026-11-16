## B3.1 Product Details Price and Availability

| Item | Value |
|---|---|
| SRS | FR-SC-B-013 |
| User stories | US-B-009 View Product Description, Specification and Images; US-B-011 View Product Availability (Figma blocks); US-B-010 and US-B-012 have no frames of their own |
| Acceptance criteria | AC-B-055, AC-B-056, AC-B-058 to AC-B-062 |
| Figma blocks | STORY US-B-009 [2522:15507](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15507), STORY US-B-011 [2522:15517](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15517) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 Product details | Default | [2513:15555](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15555) | Top bar "Product details"; photos; name; supplier card with "View store ›"; price "/ pack"; stock chip; "Item price set by the supplier"; coverage badge; delivery fee line; description; Quantity (packs) stepper; available count; Item subtotal; Add to cart; Specifications table | AC-B-055, AC-B-059 |
| SCR-B-04 | Out of stock | [2513:15885](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15885) | Stock chip "Out of stock"; stepper Disabled; Add to cart Disabled | AC-B-091 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| View store | Link | "View store ›" |
| Quantity | `Form / Quantity stepper` | "Quantity (packs)", "120 packs available" |
| Item subtotal | Row | "Item subtotal" · amount |
| Add to cart | Primary, full width | "Add to cart" |
| Specifications | Two-column list | Category, Item type, Cement type, Weight per bag, Sale unit, Available stock, Price per pack |

### 3. Navigation

```
SCR-B-02 or SCR-B-03 product card -> SCR-B-04
SCR-B-04 --View store--> SCR-B-03
SCR-B-04 --Add to cart--> toast "Added to cart" / Cart (B4.1)
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps + or − | Quantity changes; Item subtotal updates; − dimmed at 1 |
| Opens an out-of-stock product | Stepper and Add to cart are Disabled |

### 5. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Flag product | [2513:16016](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16016) | AC-B-057 (Future Release) |
| Flag received | [2513:16119](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16119) | AC-B-057 |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Out of stock frame is labelled AC-B-091 (a cart AC); no product-details AC is on it. | Figma label |
| 2 | Out of stock frame still shows "Wrong category or specification? Flag it" link; flagging is Future Release. | SRS Deferred scope |
| 3 | Flag frames show "Message supplier" and a Messages tab; Messaging is Future Release. | SRS Deferred scope |
| 4 | No loading or cannot-load state for product details. | NFRS-033 |
| 5 | Photo gallery behavior (swipe, count) is not drawn. | AC-B-055 |

## B4. Order Placement

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
