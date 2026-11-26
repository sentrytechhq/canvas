## B1.2 Login and Email Code Verification

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



| Item | Value |
|---|---|
| SRS | FR-SC-B-002 · FRS-B-009 to FRS-B-014 |
| User story | US-B-002 Buyer Login with OTP Verification |
| Acceptance criteria | AC-B-010 to AC-B-012, AC-B-014 to AC-B-016 (AC-B-013 suspended account is 2nd Semester) |
| Figma block | STORY US-B-002 [2522:15472](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15472); app launch STORY APP [2522:15768](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15768) |
| Shared with | S1.2 (same Sign in and code screens, Seller tab) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-C-09 Loading | App opens | [2513:25804](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25804) | Brand orange screen with the Canvas combination mark | none |
| SCR-C-09 Loading | Loading | [2513:25817](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-25817) | White screen, orange Canvas mark and spinner | none |
| SCR-C-01 Sign in | Default (Buyer tab) | [2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139) | Logo, "Welcome", Buyer / Seller switch, Email, Password, Remember me, Forgot password?, Sign in, "No account yet? Create one" | AC-B-010 |
| SCR-C-01 Sign in | Seller tab | [2634:15378](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2634-15378) | Same form; sub line "Manage your store, products and orders in one place." | AC-S-018 |
| SCR-C-01 Sign in | Wrong email or password | [2513:13166](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13166) | Both fields in Error; one message; password cleared | AC-B-012 |
| SCR-C-01 Sign in | Submitting | [2513:13199](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13199) | Button Disabled "Signing in…" | NFRS-030 |
| SCR-C-01 Sign in | No connection | [2513:13259](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13259) | Offline page banner; typed email kept | NFRS-033 |
| SCR-C-01 Sign in | Account suspended | [2513:13226](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13226) | Error under Email (2nd Semester, do not build in Release 1) | AC-B-013 |
| SCR-C-02 OTP verification | Default | [2513:13294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13294) | Top bar "Verify your email", six code boxes, Resend code, Verify (Disabled) | AC-B-011 |
| SCR-C-02 | Code entered | [2513:13310](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13310) | Six digits filled; Verify enabled | AC-B-011 |
| SCR-C-02 | Wrong code | [2513:13326](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13326) | Code input Error; boxes cleared | AC-B-014 |
| SCR-C-02 | Code expired | [2513:13342](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13342) | Code input Error; resend is the main action | AC-B-015 |
| SCR-C-02 | Cooling down | [2513:13358](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13358) | Resend replaced by countdown "Resend code in 0:42" | AC-B-016 |
| SCR-C-02 | Resend limit reached | [2513:13374](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13374) | Message under the boxes; Verify Disabled | AC-B-016 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Role switch | Segmented control (drawn, not a sticker component) | Buyer · Seller |
| Email | `Form / Text field` | Label "Email", placeholder "name@email.com" |
| Password | `Form / Password` | Label "Password", placeholder "Enter your password", Show |
| Remember me | `Form / Checkbox` | "Remember me" |
| Forgot password? | Text link | "Forgot password?" |
| Sign in | `Button / Text Only` Primary, full width | "Sign in" / "Signing in…" |
| Create one | Text link | "No account yet? Create one" |
| Code boxes | `Form / Code input` | Label "6-digit code", numeric keypad |
| Resend code | Text button | "Resend code" / "Resend code in 0:42" |
| Verify | Primary, full width | "Verify"; Disabled until six digits |
| Edit email | Text link | "Wrong email? Go back and edit it." |

### 3. Navigation

```
App start: SCR-C-09 App opens -> SCR-C-09 Loading -> SCR-C-01 Sign in
SCR-C-01 --Sign in--> SCR-C-02 OTP verification --Verify--> Buyer home (SCR-B-02) or supplier Account status (SCR-S-13)
SCR-C-01 --Forgot password?--> SCR-C-03 (B1.3)
SCR-C-01 --Create one--> SCR-B-01 (B1.1) or SCR-S-01 (S1.1), by the selected tab
SCR-C-02 --back arrow / "Wrong email?"--> SCR-C-01 with the email kept
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Switches Buyer / Seller | Sub line changes; the form stays the same |
| Taps Sign in | Button Disabled with "Signing in…" until the answer comes back |
| Gets a wrong email or password | Both fields show Error; one message under Password; password field is cleared |
| Types a digit | Focus moves to the next box |
| Fills six digits | Verify becomes enabled |
| Gets a wrong code | Boxes clear; error under the boxes |
| Taps Resend code | Countdown replaces the link until it can be tapped again |
| Has no connection | Offline banner under the top; typed email stays; Try again resends |

### 5. Messages on screen

| Case | Text |
|---|---|
| Wrong email or password | "Email or password is incorrect. Check both and try again." |
| Code info | "We sent a 6-digit code to your email. Check your inbox. It expires in 5 minutes." |
| Wrong code | "Code is incorrect" |
| Code expired | "Code expired, send a new one" |
| Resend wait | "Resend code in 0:42" (sample time) |
| Resend limit | "Too many codes requested. Wait a while, then request a new code." |
| No connection | "No internet connection. Nothing was sent." · "Try again" |
| Suspended (2nd Semester) | "This account is suspended. You can’t sign in right now. Contact Canvas support for help." |

### 6. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The resend wait and limit states say the length is "still to be confirmed" in Figma notes; SRS now sets them (FRS-B-011). The Figma notes need updating. | FRS-B-011 |
| 2 | No "Simulated code (no email sent)" display is drawn for Testing Only mode. | FRS-B-013, NFRS-036 |
| 3 | The Buyer / Seller switch is not a sticker sheet component. | Sticker Sheet |
| 4 | Code expired state has no visible "time left" counter, unlike Forgot password Enter code. | AC-B-015 |
| 5 | Resend limit and Submitting states carry no AC label. | Figma labels |
| 6 | The suspended state is drawn but belongs to 2nd Semester. | AC-B-013 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
