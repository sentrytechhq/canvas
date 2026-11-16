## S1.4 Logout

| Item | Value |
|---|---|
| SRS | FR-SC-S-006 |
| User story | US-S-004 Supplier Logout |
| Acceptance criteria | AC-S-035 |
| Figma block | STORY US-S-004 [2522:15640](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15640) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-11 Account | Default | [2513:25427](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25427) | Sign out at the bottom of Account | AC-S-035 |
| SCR-S-12 Account · Signed out | Signed out | [2513:25761](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25761) | Sign in screen, Seller tab, empty form | AC-S-035 |

### 2. Navigation

```
SCR-S-11 Account --Sign out--> SCR-C-01 Sign in (Seller tab, shown as SCR-S-12)
```

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Note says "lands on Sign in with a message"; no message is visible in the frame text. | Figma note |
| 2 | No confirm step and no "Signing out…" state drawn. | NFRS-030 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
