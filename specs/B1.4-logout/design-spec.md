## B1.4 Logout

| Item | Value |
|---|---|
| SRS | FR-SC-B-005 · FRS-B-023, FRS-B-024 |
| User story | US-B-004 Buyer Logout |
| Acceptance criteria | AC-B-028 |
| Figma block | STORY US-B-004 [2522:15482](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15482) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-13 Account | Default (Sign out button) | [2513:21791](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21791) | Secondary button "Sign out" at the bottom of Account Settings | AC-B-028 |
| SCR-B-23 Account · Signed out | Signed out | [2513:22091](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22091) | Sign in screen, empty form | AC-B-028 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Sign out | `Button / Text Only` Secondary, full width | "Sign out" |

### 3. Navigation

```
SCR-B-13 Account --Sign out--> SCR-C-01 Sign in (shown as SCR-B-23)
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Taps Sign out | Goes straight to Sign in; Back must not return to account screens |
| Lands on Sign in | Fields are empty; no account data stays on screen |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | No confirm step is drawn before signing out. Confirm whether none is wanted. | Figma |
| 2 | No "Signing out…" state is drawn. | NFRS-030 |
| 3 | SCR-B-23 is a copy of SCR-C-01; build it as the same Sign in screen, not a new one. | Figma |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
