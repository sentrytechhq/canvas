## B4.1 Add Product and View Cart

| Item | Value |
|---|---|
| SRS | FR-SC-B-015 |
| User story | US-B-014 Add Product to Cart and View Cart |
| Acceptance criteria | AC-B-080 to AC-B-088, AC-B-090, AC-B-215 |
| Figma block | STORY US-B-014 [2522:15532](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15532) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-04 Product details | Added to cart | [2513:15747](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15747) | Success toast with shortcut to cart; cart count goes up | AC-B-082 |
| SCR-B-04 | Out of reach | [2513:15649](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15649) | Message "This store does not deliver to your address"; Add to cart Disabled; pickup offered | AC-B-087 |
| SCR-B-05 Cart | Default | [2513:16221](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16221) | Step bar (Catalog, Cart, Checkout); items grouped by supplier with Remove, Subtotal, "Add more items"; summary; action bar | AC-B-081, AC-B-059 |
| SCR-B-05 | Two suppliers | [2513:16279](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16279) | Two supplier groups, each with a subtotal | AC-B-086 |
| SCR-B-05 | Address changed | [2513:16342](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16342) | Notice "We checked your cart for your new address"; unreachable items marked Out of reach | AC-B-088 |
| SCR-B-05 | Item unavailable | [2513:16429](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16429) | Notice; item moved to "No longer available" | AC-B-084 |
| SCR-B-05 | Price changed | [2513:16492](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-16492) | Notice "A price changed"; old and new price on the line | AC-B-085 |
| SCR-B-05 | Invalid quantity | [2747:41697](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2747-41697) | Message that quantity must be a whole number of 1 or more; last valid quantity kept | AC-B-213 |
| SCR-B-25 All carts | Default | [2671:19521](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19521) | "Deliver to" address; one card per supplier with lead time and subtotal; "View your cart" | AC-B-215 |
| SCR-B-25 | Cart menu | [2671:19836](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19836) | Bottom sheet: Add more items, Delete cart, Close | AC-B-215 |
| SCR-B-25 | Empty | [2671:19256](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2671-19256) | "Still looking?" · "You haven’t added anything to your cart" · Browse button | AC-B-090 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Add to cart | Primary (B3.1) | "Add to cart" |
| Remove | Text button on each line | "Remove" |
| Add more items | Row "+ label", left-aligned | "Add more items" |
| Cart action bar | Total left, amount right, divider, full-width Primary | "Total (incl. fees)" · "Place order" (Disabled when nothing can be ordered) |
| View your cart | Button on each All carts card | "View your cart" |
| Cart three-dots | Icon button | opens the Cart menu sheet |

### 3. Navigation

```
SCR-B-04 --Add to cart--> toast --shortcut--> SCR-B-05
Bottom bar Carts -> SCR-B-25 --View your cart--> SCR-B-05 --Place order--> SCR-B-06 (B4.3)
SCR-B-05 --Add more items--> SCR-B-02 --> SCR-B-04
SCR-B-25 three dots --Delete cart--> confirm (not drawn) ; --Add more items--> SCR-B-02
```
The cart screen has no bottom bar. One supplier group = one order later.

### 4. Interactions

| When the user | The screen does |
|---|---|
| Changes address | Cart is checked again; notice at top; affected lines marked |
| Sees a price change | Old and new price on the line; notice above the list |
| Taps Remove | Line leaves the cart; totals update |
| Types a wrong quantity | Quantity returns to the last valid number with a message |

### 5. Messages on screen

| Case | Text |
|---|---|
| Out of reach | "This store does not deliver to your address" |
| Address changed | "We checked your cart for your new address" |
| Unavailable | "Some items are no longer available" · "They were moved below and won’t be included at checkout." |
| Price | "A price changed" · "Cement is now ₱360.00 / pack. Check your total before you continue." |
| Empty | "Still looking?" · "You haven’t added anything to your cart" |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Frame [2513:15093](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15093) "Cart from costing" (AC-B-089) still in the block; Project Costing is removed. | Costing removed |
| 2 | Cart button reads "Place order", same as the Checkout button (SCR-B-07). | Figma |
| 3 | Delete cart has no confirm dialog drawn. | AC-B-215 |
| 4 | No empty single-cart state (empty cart cannot reach SCR-B-05, AC-B-083 has no screen). | Figma |
| 5 | No loading or cannot-load state for carts. | NFRS-033 |
| 6 | Invalid quantity frame shows the message only in the note; confirm the on-screen text. | AC-B-213 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
