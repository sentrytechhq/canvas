## S5.1 Order Visibility

| Item | Value |
|---|---|
| SRS | FR-SC-S-018 |
| User story | US-S-015 View Orders and Order Details |
| Acceptance criteria | AC-S-092 to AC-S-100 |
| Figma block | STORY US-S-015 [2522:15695](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15695) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-07 Orders | Default | [2513:23358](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23358) | Status tabs (All, Awaiting Acceptance, Accepted, Ready for pickup, Ready for delivery, Out for delivery, Completed, Cancelled, Declined); cards with buyer name, order number and date, total, "Cash on delivery" | AC-S-092 |
| SCR-S-07 | Loading | [2513:23437](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23437) | Grey blocks in place of cards | AC-S-098 |
| SCR-S-07 | Empty tab | [2513:23450](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23450) | This tab has no orders; new orders come with a notification | AC-S-094 |
| SCR-S-07 | No orders yet | [2743:17430](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17430) | Never received an order | AC-S-099 |
| SCR-S-08 Order details | Pending | [2513:23524](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23524) | Items, total, delivery contact and address, status; Accept and Decline | AC-S-093 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Status tabs | `Nav / Order status tabs` | list above |
| Order card | Card | opens SCR-S-08 |
| Accept / Decline | Primary / Secondary | labels not read |

### 3. Navigation

```
Bottom bar Orders -> SCR-S-07 --card--> SCR-S-08 Order details --Decline--> SCR-S-09 (S5.2)
SCR-C-05 notice -> SCR-S-08
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The tab list in SCR-S-07 Default and in the Delivered tab frame differ (Pending / Confirmed vs Awaiting Acceptance / Accepted). | NFRS-024 |
| 2 | Order details Pending frame shows "Delivered" in its status line while the order is Pending; check the sample. | Figma [2513:23524](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23524) |
| 3 | No cannot-load state for the orders list. | NFRS-033 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
