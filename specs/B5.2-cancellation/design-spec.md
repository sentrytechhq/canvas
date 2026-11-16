## B5.2 Cancellation

| Item | Value |
|---|---|
| SRS | FR-SC-B-023 |
| User story | US-B-021 Cancel a Pending Order |
| Acceptance criteria | AC-B-151 to AC-B-158 (frames label AC-B-153 to AC-B-157) |
| Figma block | STORY US-B-021 [2522:15567](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15567) |

### 1. Screens and states (all on SCR-B-11 Order details)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Cancel dialog | [2513:18617](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18617) | Dialog with optional reason; cancels only on confirm | AC-B-153 |
| Ask to cancel | [2513:18813](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18813) | Banner "The supplier accepted this order"; "Ask to cancel" available until Ready; ready-by line | AC-B-155 |
| Cancel request sent | [2513:18902](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18902) | "Cancel request sent · Waiting for ABC Hardware Store"; ready-by paused | AC-B-155 |
| Cancel request declined | [2513:18993](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-18993) | "The supplier declined your cancel request"; ready-by resumed | AC-B-157 |
| Cancelled after request (cash) | [2513:19164](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19164) | "Cancelled: you asked to cancel"; nothing to refund | AC-B-156 |
| Cancelled at the same moment | [2513:19719](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-19719) | "Accepted at the same moment" | AC-B-154 |

### 2. Fields and buttons

| Control | Text on screen |
|---|---|
| Cancel order (while Awaiting Acceptance) | "Cancel order" button; opens dialog |
| Reason | optional text field in dialog |
| Ask to cancel (after acceptance) | button replaces Cancel; once per order |
| View status | banner with deadline text |

### 3. Navigation

```
SCR-B-11 --Cancel order--> dialog --confirm--> SCR-B-11 Cancelled
SCR-B-11 --Ask to cancel--> SCR-B-11 Cancel request sent --> Declined or Cancelled
```

### 4. Messages on screen

| Case | Text |
|---|---|
| Accepted | "The supplier accepted this order" · "You can ask the supplier to cancel until it is Ready for delivery. You can ask only once per order." |
| Request sent | "Cancel request sent" · "Waiting for ABC Hardware Store." |
| Declined | "The supplier declined your cancel request" · "Your order continues and the ready-by deadline resumes." |
| Cancelled | "Cancelled: you asked to cancel" · "You pay cash, so there is nothing to refund." |
| Same moment | "Accepted at the same moment" · "You cancelled while the supplier accepted. The first valid action stood, so this order is Accepted." |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Cancel dialog button labels and the reason field wording were not read. | Figma |
| 2 | Once Ready, no cancel control must show; no frame shows that state. | AC-B-155 |
| 3 | The "Cancelled" chip look for a request-cancel vs a direct cancel is the same frame family. | NFRS-026 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
