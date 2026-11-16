## S8.1 Supplier Notifications

| Item | Value |
|---|---|
| SRS | FR-SC-S-034 |
| User story | US-S-027 View Notifications (US-S-025 and US-S-026 have no frames) |
| Acceptance criteria | AC-S-147 to AC-S-153 |
| Figma block | STORY US-S-027 [2522:15755](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15755) |

### 1. Screens and states (SCR-C-05 Notifications, supplier)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Supplier | [2513:21335](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21335) | Notification list with order and account notices. Sample text: "New order CN-10260 received.", "12 hours left to accept order CN-10260.", "Your business permit has expired…", "Payment received for order CN-10241." | AC-S-152, AC-S-015, AC-S-149 |

### 2. Navigation

| From | Action | To |
|---|---|---|
| Notifications | Tap a notice | The screen the notice is about (for example Orders) |
| Bottom bar | Tap Notifications | SCR-C-05 |

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | "Payment received for order CN-10241." is online-payment wording. Release 1 is cash only. | AC-S-152 |
| 2 | US-S-025 and US-S-026 have no frames. | AC-S-147 |

---

## S9. Problem Reports (Supplier)

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
