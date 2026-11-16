## B2.1 Product Search and Browsing

| Item | Value |
|---|---|
| SRS | FR-SC-B-009 |
| User story | US-B-006 Search Products |
| Acceptance criteria | AC-B-039 to AC-B-046 |
| Figma block | STORY US-B-006 [2522:15492](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15492) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-02 Catalog and search | Default | [2513:13822](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13822) | Top bar with search ("Search products or suppliers"), notification count, category chips (All, Cement, Steel, Lumber, Tools, Electrical), sample ad banner, "Shop by category" tiles, "Top brands", product cards; bottom bar (Shop active) | AC-B-040 |
| SCR-B-02 | Search results | [2513:13968](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13968) | Results list from many suppliers | AC-B-039 |
| SCR-B-02 | Matched by spec value | [2690:15577](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2690-15577) | Line "1 product has “Grade 60” in its specifications"; card shows "Spec: Grade 60" | AC-B-044 |
| SCR-B-02 | Out of stock item | [2513:14172](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14172) | Card with "Out of stock" chip, still tappable | AC-B-040 |
| SCR-B-02 | No results | [2513:14237](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14237) | `Feedback / Empty state` Search no results, "Clear filters" | AC-B-041 |
| SCR-B-02 | Loading | [2513:14256](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14256) | `Feedback / Loading` Product list | AC-B-045 |
| SCR-B-02 | Skeleton loading | [2513:14274](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14274) | Skeleton rows | AC-B-045 |
| SCR-B-02 | No connection | [2513:14329](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14329) | Offline page banner and Cannot load empty state with Try again | AC-B-046 |
| SCR-B-02 | Coverage badges | [2513:14349](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14349) | "Deliver to" row with address and Change; badges Delivers to you, Out of reach (grey), Pickup only | AC-B-042 |
| SCR-B-02 | Address not set | [2513:14488](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14488) | Prompt "Set your delivery address" with "Set address"; no badges | AC-B-043 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Search | `Nav / Top bar` Main with search | "Search products or suppliers" |
| Category chips | Chip row (drawn) | All · Cement · Steel · Lumber · Tools · Electrical |
| Product card | Card (Other UI) | Name, price in `brand/orange` with "/ pack", grey line "City \| N days", supplier name, stock chip, coverage badge |
| Supplier name on card | Link | Opens the supplier store |
| Deliver to row | Row with Change link | "Deliver to" · address · "Change" |
| Set address | Primary | "Set address" |
| Clear filters | Secondary | "Clear filters" |
| Try again | Primary | "Try again" |

### 3. Navigation

```
Bottom bar Shop -> SCR-B-02 Default
Search typed -> Search results (same screen)
Product card -> SCR-B-04 Product details (B3.1)
Supplier name -> SCR-B-03 Supplier store (B2.3)
Filter / Sort -> sheets (B2.2)
Set address / Change -> address picker (SCR-B-16 Find address flow)
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Types in search and submits | List shows matching products from all suppliers |
| Taps a chip | List narrows to that category; active chip highlighted |
| Waits for results | Skeleton rows, never a blank or empty list |
| Has no connection | Banner and Cannot load state; Try again reloads |
| Has no delivery address | Prompt replaces badges until an address is set |

### 5. Messages on screen

| Case | Text |
|---|---|
| No results | "No results for “Cmnt”" · "Check the spelling or clear your filters." |
| No connection | "No internet connection." · "No connection" · "Check your connection and try again." |
| Address prompt | "Set your delivery address" |
| Spec match line | "1 product has “Grade 60” in its specifications" |
| Missing fee | "Delivery fee not set" |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Home sample ad still says "Try Project Costing" and "Compare supplier prices for your project list." Project Costing is removed. | Costing removed 07.11.2026 |
| 2 | "Delivery fee not set" appears on a card, but stores cannot publish without fees (memory of the 02.11 decision). Confirm whether this text stays. | Coverage badges frame |
| 3 | "Pending supplier confirmation" coverage chip is used in the frame; no AC names it. | Status / Coverage |
| 4 | Two loading states (Loading and Skeleton loading) look alike; keep one. | Figma |
| 5 | Out of stock item state has no AC label. | Figma labels |
| 6 | The orange price fails text contrast (2.90:1). | Part A 9.1 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
