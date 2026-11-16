## B2.2 Product Filtering and Sorting

| Item | Value |
|---|---|
| SRS | FR-SC-B-010 |
| User story | US-B-007 Filter and Sort Products |
| Acceptance criteria | AC-B-047 to AC-B-050 |
| Figma block | STORY US-B-007 [2522:15497](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15497) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-02 | Filter sheet | [2513:14018](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14018) | Bottom sheet "Filters": left menu of sections, Price range, Shipping option, Brand, Shipped from, Category, delivery toggle; Reset (Secondary) and Apply (Primary) | AC-B-047 |
| SCR-B-02 | Filter sheet · expanded | [2619:15291](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2619-15291) | Same sheet with "Show more" opened ("Show less" to collapse) | AC-B-047 |
| SCR-B-02 | Sort sheet | [2513:14108](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-14108) | Bottom sheet "Sort by": Relevance, Latest, Price: High to Low, Price: Low to High | AC-B-048 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Filter section menu | Side menu inside sheet | Active item orange with a line on its left |
| Price range | Two number fields (drawn) | "Price range" |
| Badge groups | Selectable chips | Brand, Shipped from values (samples) |
| Show more / Show less | Text button | "Show more" · "Show less" |
| Sheet buttons | Secondary + Primary, paired | Reset · Apply (labels as drawn) |
| Sort options | Radio list | Relevance · Latest · Price: High to Low · Price: Low to High |

### 3. Navigation

```
SCR-B-02 --Filter icon--> Filter sheet --Apply--> SCR-B-02 filtered
SCR-B-02 --Sort--> Sort sheet --pick option--> SCR-B-02 sorted
Either sheet --X or scrim--> SCR-B-02 unchanged
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps a menu item in the filter sheet | Sheet scrolls to that section; item turns orange |
| Taps Show more | Group expands; label changes to Show less |
| Picks a sort option | Sheet closes; list reorders |
| Filters to nothing | No results empty state with Clear filters (B2.1) |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Figma note: Price range, Shipping option, Brand and Shipped from were requested but are not in the business rules or ACs. Only Category and the delivery toggle are backed (AC-B-049, AC-B-050). | Figma note 2513:14014 |
| 2 | Sort labels differ from the note: "Latest" on screen vs "newest" in the note. | Figma 2513:14104 |
| 3 | Brand and Shipped from values are made-up samples. | Figma note |
| 4 | No state shows active filter count or chips on SCR-B-02 after Apply. | AC-B-047 |
| 5 | Sheet button labels were not read from the frame text; confirm "Reset" / "Apply" wording in Figma. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
