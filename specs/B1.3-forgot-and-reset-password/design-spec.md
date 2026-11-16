## B1.3 Forgot and Reset Password

| Item | Value |
|---|---|
| SRS | FR-SC-B-004 · FRS-B-017 to FRS-B-022 |
| User story | US-B-003 Forgot and Reset Password |
| Acceptance criteria | AC-B-018 to AC-B-027 |
| Figma block | STORY US-B-003 [2522:15477](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15477) |
| Shared with | S1.3 (same screens; AC-S-025 to AC-S-034) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-C-03 Forgot password | Default | [2513:13403](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13403) | Top bar "Forgot password", heading "Reset your password", Email, "Send code to email", "Back to sign in" | AC-B-018 |
| SCR-C-03 | Invalid email | [2513:13419](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13419) | Email in Error | AC-B-021 |
| SCR-C-03 | Code sent | [2513:13435](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13435) | Heading "Check your email", neutral message, button "Enter the code" | AC-B-020 |
| SCR-C-03 | Enter code | [2513:13457](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13457) | Six code boxes, "Time left: 4:12", Resend code, Verify (Disabled) | AC-B-025 |
| SCR-C-03 | Code entered | [2513:13473](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13473) | Six digits; Verify enabled | AC-B-026 |
| SCR-C-03 | Wrong code | [2513:13489](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13489) | Code input Error | AC-B-027 |
| SCR-C-04 Reset password | Default | [2513:13512](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13512) | Heading "Set a new password", note, New password, Confirm new password, "Save new password" | AC-B-019 |
| SCR-C-04 | Passwords do not match | [2513:13528](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13528) | Confirm field in Error | AC-B-023 |
| SCR-C-04 | Password breaks the rule | [2513:13544](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13544) | New password in Error | AC-B-024 |
| SCR-C-04 | Saving | [2513:13560](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13560) | Button Disabled "Saving…" | NFRS-030 |
| SCR-C-01 Sign in | Password changed | [2513:13576](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13576) | Sign in with success toast | AC-B-022 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Email | `Form / Text field` | "Email", placeholder "name@email.com" |
| Send code to email | Primary, full width | "Send code to email" |
| Back to sign in | Text link | "Back to sign in" |
| Enter the code | Primary, full width | "Enter the code" |
| Code boxes | `Form / Code input` | "6-digit code" |
| Resend code | Text button | "Resend code" |
| Verify | Primary, full width | "Verify" |
| New password | `Form / Password` | "New password", placeholder "Create a password", Show |
| Confirm new password | `Form / Password` | "Confirm new password", placeholder "Type it again" |
| Save new password | Primary, full width | "Save new password" / "Saving…" |

### 3. Navigation

```
SCR-C-01 --Forgot password?--> SCR-C-03 Default --Send code--> Code sent --Enter the code--> Enter code
Enter code --Verify (correct)--> SCR-C-04 Reset password --Save--> SCR-C-01 Sign in with toast
SCR-C-03 --Back to sign in / back arrow--> SCR-C-01
Enter code --"Wrong email? Go back and edit it."--> SCR-C-03 with email kept
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Sends any valid email | Same "Check your email" message every time |
| Types an invalid email | Error under Email; stays on Default |
| Is on Enter code | "Time left" counts down |
| Types six digits | Verify enabled |
| Taps Save new password | Button Disabled "Saving…" |
| Saves successfully | Lands on Sign in; success toast at the bottom |

### 5. Messages on screen

| Case | Text |
|---|---|
| Intro | "Enter the email you use for Canvas. We’ll send a 6-digit code to reset your password." |
| Invalid email | "Enter a valid email address, like name@email.com" |
| Code sent | "If this email has an account, a code was sent to it. Check your inbox. It expires in 5 minutes." |
| Wrong or expired code | "Code is incorrect or has expired. Try again or resend a code." |
| Reset note | "You’ll be signed out on other devices after saving." |
| Passwords differ | "Passwords don’t match" |
| Rule broken | "Your new password breaks the password rule. Nothing was saved." |
| Success toast | "Password changed. Sign in with your new password." |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The rule message does not say the rule. SRS now gives it (8 to 72 characters, a letter and a number). | FRS-B-021, AC-B-024 |
| 2 | Wording differs from registration: "Passwords don’t match" here, "The passwords do not match. Type the same password again." on SCR-B-01. | NFRS-024 |
| 3 | No cooldown or resend-limit state on Enter code (drawn only on SCR-C-02). | FRS-B-019 |
| 4 | Passwords do not match frame shows "Enter your password" as the confirm placeholder, not "Type it again". | Figma 2513:13528 |
| 5 | Saving state has no AC label. | Figma labels |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
