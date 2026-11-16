## B2.3 Supplier Store Browsing

| Item | Value |
|---|---|
| SRS | FR-SC-B-011 |
| User story | US-B-008 View Supplier Store and Products |
| Acceptance criteria | AC-B-051 to AC-B-054, AC-B-063 |
| Figma block | STORY US-B-008 [2522:15502](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15502) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-03 Supplier store | Default | [2513:15393](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15393) | Top bar store name; banner; logo letter; city; rating; coverage badge; description; Address, Contact, Hours; "Business permit on file · Not verified by Canvas"; test label; Products list | AC-B-051, AC-B-063 |
| SCR-B-03 | Permit expired | [2698:81](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2698-81) | Line "Business permit expired" instead of "on file" | AC-B-063 |
| SCR-B-03 | No products yet | [2513:15478](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15478) | Empty state | AC-B-053 |
| SCR-B-03 | Store unavailable | [2513:15507](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15507) | Message and "Browse products" | AC-B-054 |
| SCR-B-03 | Loading | [2513:15536](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-15536) | `Feedback / Loading` Product list | NFRS-033 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Back | `Nav / Top bar` Sub page | store name as title |
| Coverage badge | `Status / Coverage` | "Delivers to you" |
| Info rows | Label + value | Address · Contact · Hours |
| Permit line | Caption | "Business permit on file · Not verified by Canvas" |
| Test label | Caption | "Test prototype: suppliers are not verified by Canvas" |
| Product cards | Card | Same as B2.1 |
| Browse products | Primary | "Browse products" |

### 3. Navigation

```
SCR-B-02 card supplier name -> SCR-B-03 --product card--> SCR-B-04 Product details
SCR-B-04 "View store ›" -> SCR-B-03
Store unavailable --Browse products--> SCR-B-02
```

### 4. Messages on screen

| Case | Text |
|---|---|
| No products | "No products yet" · "This store has not added products. Check back later." |
| Unavailable | "This store is unavailable" · "The supplier isn’t taking orders right now. Browse other suppliers instead." |
| Permit expired | "Business permit expired" |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Rating "4.0" shows on the store; reviews are Future Release. Hide in Release 1 or keep as placeholder. | SRS Deferred scope |
| 2 | No "cannot load" state for the store. | NFRS-033 |
| 3 | Store unavailable note mentions suspension (2nd Semester). | AC-B-054 |

## B3. Product Selection

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
