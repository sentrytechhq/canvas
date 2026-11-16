## B5.4 Fulfillment Updates and Exceptions

| Item | Value |
|---|---|
| SRS | FR-SC-B-025 (FR-SC-B-026 Replacement and Refund is Future Build) |
| User story | US-B-023 Receive Order Updates |
| Acceptance criteria | AC-B-163, AC-B-164, AC-B-173 (replacement offer AC-B-166 is later) |
| Figma block | STORY US-B-023 [2522:15577](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15577) |

### 1. Screens and states (SCR-B-11 unless noted)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cancelled, no answer in 24 hours | [2513:19244](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19244) | "Cancelled: no answer within 24 hours" | AC-B-164 |
| Declined | [2513:19411](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19411) | "Declined by the supplier" · "Reason: …" | none |
| Pickup not collected | [2513:20730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20730) | "Cancelled: not collected" · collect-by date | AC-B-173 |
| Order cancelled notice (SCR-C-05) | [2513:21266](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21266) | Notification row for the cancellation | AC-B-174 |

### 2. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Replacement offer | [2513:20635](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-20635) | AC-B-166 |

### 3. Navigation

```
SCR-C-05 notice --tap--> SCR-B-11 (current status shown)
Declined or Cancelled --Browse--> SCR-B-02
```

### 4. Messages on screen

| Case | Text |
|---|---|
| No answer | "Cancelled: no answer within 24 hours" · "ABC Hardware Store did not accept or decline within 24 hours, so this order is cancelled." |
| Declined | "Declined by the supplier" · "Reason: not enough stock for the steel bars right now." |
| Not collected | "Cancelled: not collected" |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Declined frame has no AC label. | Figma |
| 2 | Failed delivery and "Ready for pickup" buyer states are not drawn on their own. | AC-B-163 |
| 3 | Declined frame still sits near the replacement offer flow (Release 2). | SRS v7 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
