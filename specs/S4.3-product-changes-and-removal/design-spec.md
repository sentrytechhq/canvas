## S4.3 Product Changes and Removal

| Item | Value |
|---|---|
| SRS | FR-SC-S-014 |
| User story | US-S-010 Edit Product and Update Description; US-S-011 Remove Product |
| Acceptance criteria | AC-S-067 to AC-S-075 |
| Figma block | STORY US-S-010 [2522:15670](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15670), STORY US-S-011 [2522:15675](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15675) |

### 1. Screens and states (SCR-S-06)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default (edit) | [2513:22983](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22983) | Filled product: category, item type, specifications, pieces and price per sale unit, stock, maximum deliverable quantity | AC-S-067, AC-S-063, AC-S-060, AC-S-064, AC-S-065 |
| In open orders | [2513:23253](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23253) | "This product is in 2 open orders" · "Placed orders keep their price and details. Your changes apply to new orders only." | AC-S-070 |
| Remove confirm | [2513:23302](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23302) | "Remove this product?" · "Buyers will no longer see it. Carts that hold it show it as unavailable. Placed orders are…" | AC-S-072 |

### 2. Navigation

```
SCR-S-05 row --> SCR-S-06 edit --Save--> SCR-S-05
SCR-S-06 --Remove--> dialog --confirm--> SCR-S-05
```

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Remove and dialog button labels were not read. | Figma |
| 2 | The remove dialog text is cut in the read; check the full wording. | AC-S-072 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
