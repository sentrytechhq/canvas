## S3.1 Delivery Setting and Capacity

| Item | Value |
|---|---|
| SRS | FR-SC-S-026 (FR-SC-S-031 Overall Capacity Limits is Future Build) |
| User story | US-S-006 (service area part) |
| Acceptance criteria | AC-S-043 to AC-S-045, AC-S-060, AC-S-065 |
| Figma block | STORY US-S-006 [2522:15650](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15650) |

### 1. Screens and states (SCR-S-03)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Add service area | [2513:22454](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22454) | "Service area"; "A zone is a named group of areas with one delivery fee."; zone name; pick cities or municipalities from a fixed list; one delivery fee | AC-S-044 |
| Add service area · Filled | [2513:22480](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22480) | All filled; Save service area | AC-S-043 |
| Add service area · Required field missing | [2513:22506](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22506) | Message under each empty field | none |
| Delivery settings list (on Unpublish frame) | [2513:22573](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22573) | Rows "Service area: Antipolo City · ₱250" with Remove | AC-S-048 |

### 2. Navigation

```
SCR-S-03 --Add service area--> form --Save service area--> SCR-S-03 (zone listed under Delivery settings)
```

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Maximum deliverable quantity is set on the product (S4.2), not here. | AC-S-065 |
| 2 | Overall capacity limits are Future Build; nothing to draw. | SRS v7 |
| 3 | Edit an existing zone is not drawn (only add and Remove). | Figma |
| 4 | Field labels and error text not read. | Figma |

---

## S4. Product Management

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
