## B6.1 Buyer Notifications

| Item | Value |
|---|---|
| SRS | FR-SC-B-030 |
| User story | US-B-030 View Notifications (US-B-029 new message notices are Future Release) |
| Acceptance criteria | AC-B-174, AC-B-175, AC-B-197 to AC-B-200 |
| Figma block | STORY US-B-030 [2522:15612](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15612) |

### 1. Screens and states (SCR-C-05 Notifications)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:21197](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21197) | Top bar; "Newest first"; "Mark all as read"; rows with type icon, summary, time, unread dot; top row is a pickup reminder | AC-B-197, AC-B-175 |
| Empty | [2513:21404](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21404) | "No notifications yet" · "Updates about your orders will show here." | AC-B-199 |
| Item no longer exists | [2513:21420](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21420) | "This item is gone" · "The order or conversation this notification is about is no longer available." | AC-B-198 |
| Notice older than status | [2513:21436](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21436) | Order details with note "The notification said this order was accepted. It is now being prepared, so the latest status is shown." | none |
| Order cancelled | [2513:21266](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21266) | Row "Order CN-10241 was cancelled: …" | AC-B-174 |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Mark all as read | Text button |
| Notice row | Tap opens the order |
| Bell | `Nav / Top bar` Main, with unread count |

### 3. Navigation

```
Top bar bell -> SCR-C-05 --row--> SCR-B-11 Order details
Item no longer exists --> back to SCR-C-05
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Sample rows include "Payment received for orders…". Release 1 is cash; reword. | SRS cash only |
| 2 | "Notice older than status" says "being prepared"; Release 1 status names differ. | NFRS-024 |
| 3 | Frame mentions "conversation"; messaging is Future Release. | SRS v7 |
| 4 | No loading or cannot-load state for notifications. | NFRS-033 |

## B7. Complaint and Returns

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
