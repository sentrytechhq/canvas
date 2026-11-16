## S1.5 Profile and Password Changes

| Item | Value |
|---|---|
| SRS | FR-SC-S-007 (FR-SC-S-008 Download and FR-SC-S-009 Delete are Future Release) |
| User story | US-S-005 Manage My Account and Data |
| Acceptance criteria | AC-S-036, AC-S-040 |
| Figma block | STORY US-S-005 [2522:15645](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15645) |

### 1. Screens and states (SCR-S-11)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:25427](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25427) | Rows: Manage my profile, Store location, Change password, Privacy Policy, Terms and Conditions; Sign out | AC-S-036 |
| Edit profile | [2513:25497](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25497) | Mobile and email fields; notes about the code for a new email | AC-S-036 |
| Verify new email | [2513:25516](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25516) | "Verify your new email" · "We sent a 6-digit code to your email. Check your inbox. It expires in 5 minutes." | AC-S-036 |
| Profile updated | [2513:25535](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25535) | Confirmation message | none |
| Change password | [2513:25571](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25571) | Current, New, Confirm; "The new password follows the same rule as when you registered." | AC-S-040 |
| Wrong current password | [2513:25591](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25591) | Error under Current password | none |
| Password breaks the rule | [2513:25611](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25611) | Error under New password | none |
| Password changed | [2513:25631](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25631) | Confirmation; stays signed in | none |

Frames drawn for later releases (do not build in Release 1): Data download [2513:25461](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25461) (AC-S-037), Delete blocked [2513:25667](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25667) (AC-S-039), Delete confirm [2513:25720](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25720) (AC-S-038).

### 2. Fields and buttons

As B1.5: `Form / Text field`, `Form / Mobile number`, `Form / Password`, Primary Save, Secondary Cancel (labels not read for the supplier frames).

### 3. Navigation

```
SCR-S-11 --Manage my profile--> Edit profile --Save (email changed)--> Verify new email --> Profile updated
SCR-S-11 --Change password--> form --Save--> Password changed (stays)
SCR-S-11 --Sign out--> S1.4
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Default still lists Download my data and Delete account (Future Release in SRS v7). | SRS Deferred scope |
| 2 | Frame named "Verify new mobile" but text says email. | Figma name |
| 3 | Error texts for wrong password and rule not read. | Figma |
| 4 | "Store location" row is on Account; its screen is not in this block. | Figma |

## S2. Store Management

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
