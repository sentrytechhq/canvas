## B1.1 Buyer Registration

| Item | Value |
|---|---|
| SRS | FR-B-001 · FR-SC-B-001 Buyer Registration · FRS-B-001 to FRS-B-008 · Release: 1st Sem (To Implement) |
| User story | US-B-001 Buyer Registration |
| Acceptance criteria | AC-B-001 to AC-B-009, AC-B-212, AC-B-214 (US-AC v8) |
| HTA | B1 Create a buyer account (B1.1 to B1.5) |
| Figma block | STORY US-B-001 (2522:15467) on High-Fidelity Design · (US-AC v5/v6) |
| Shared with | B1.2 Login and Email Code Verification (code screen SCR-C-02) |

### 1. Pages and Figma frames

Link pattern: `https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=<id with - instead of :>`

| Screen | State | Frame | Node | ACs labelled in Figma |
|---|---|---|---|---|
| SCR-B-01 Buyer registration | Default | SCR-B-01 · Buyer registration · Default | [2513:13615](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13615) | AC-B-001, AC-B-006 |
| SCR-B-01 | Populated | SCR-B-01 · Buyer registration · Populated | [2513:13730](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13730) | AC-B-002, AC-B-006 |
| SCR-B-01 | Field errors | SCR-B-01 · Buyer registration · Field errors | [2513:13638](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13638) | AC-B-004, AC-B-212, AC-B-006 |
| SCR-B-01 | Email already registered | SCR-B-01 · Buyer registration · Email already registered | [2513:13661](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13661) | AC-B-005, AC-B-006 |
| SCR-B-01 | Consent not ticked | SCR-B-01 · Buyer registration · Consent not ticked | [2513:13684](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13684) | AC-B-006 |
| SCR-B-01 | Passwords do not match | SCR-B-01 · Buyer registration · Passwords do not match | [2513:13707](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13707) | AC-B-007, AC-B-006 |
| SCR-B-01 | Under 18 | SCR-B-01 · Buyer registration · Under 18 | [2788:1130](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2788-1130) | AC-B-006 |
| SCR-B-01 | Submitting | SCR-B-01 · Buyer registration · Submitting | [2513:13753](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13753) | none |
| SCR-B-01 | Code sent | SCR-B-01 · Buyer registration · Code sent | [2513:13776](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13776) | AC-B-003, AC-B-006 |
| SCR-B-01 | Terms and Conditions sheet | SCR-B-01 · Buyer registration · Terms and Conditions sheet | [2871:7](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2871-7) | none (no AC exists for the sheet) |
| SCR-B-01 | Privacy Policy sheet | SCR-B-01 · Buyer registration · Privacy Policy sheet | [2871:75](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2871-75) | none (no AC exists for the sheet) |
| SCR-C-02 OTP verification | Default and its states | SCR-C-02 · OTP verification · Default | [2513:13294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13294) | Specified in B1.2 |
| SCR-B-24 Registration successful | Default | SCR-B-24 · Registration successful · Default | [2651:15252](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2651-15252) | AC-B-214, AC-B-011 |

Entry point: SCR-C-01 Sign in · Default ([2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139)), link "No account yet? Create one".

### 2. Layout of SCR-B-01

Top to bottom, no bottom navigation bar:

1. Status bar.
2. `Nav / Top bar` Sub page: back arrow, title "Create a buyer account".
3. Heading "Create your account" (Roboto Medium 22) and sub line "Buy construction materials from local suppliers."
4. Six fields, then the consent checkbox, 16 apart.
5. Full-width primary button "Create account".
6. Line "Already have an account? **Sign in**" (Sign in is a link).

Body padding: top 24, sides 16, bottom 32. The whole body scrolls.

### 3. Fields

| # | Label | Component | Placeholder | Error text on screen (Figma) | Ref |
|---|---|---|---|---|---|
| 1 | Full name | `Form / Text field` | Juan dela Cruz | "Enter your full name." | AC-B-004, FRS-B-003 |
| 2 | Email | `Form / Text field`, email keyboard | name@email.com | "Enter a valid email address, like name@email.com" · "This email already has an account. Sign in instead." | AC-B-004, AC-B-005 |
| 3 | Mobile number | `Form / Mobile number` (+63 prefix), number keypad | 000 000 0000 | "Enter a mobile number like +63 000 000 0000." | AC-B-004, AC-B-008 |
| 4 | Date of birth | `Form / Text field` | MM/DD/YYYY | "You must be 18 or older to register." | AC-B-006, FRS-B-002 |
| 5 | Password | `Form / Password`, Show toggle | Create a password | "This password does not meet the password rule: [set in the SRS]." | AC-B-212, FRS-B-005 |
| 6 | Confirm password | `Form / Password`, Show toggle | Type it again | "The passwords do not match. Type the same password again." | AC-B-007 |
| 7 | Consent | `Form / Checkbox`, unticked at start | "I agree to the **Terms and Conditions** and have read the **Privacy Policy**" | "Agree to the Terms and Conditions and Privacy Policy to continue" | AC-B-006, AC-B-009 |

All fields show a label above the field. Each error shows under its own field, with the error icon and a red border (Error state).

### 4. Buttons and links

| Control | Type | Action |
|---|---|---|
| Back arrow | Top bar icon | Back to SCR-C-01 Sign in |
| "Terms and Conditions" (bold words in the checkbox line) | Inline link | Opens the Terms and Conditions bottom sheet |
| "Privacy Policy" (bold words in the checkbox line) | Inline link | Opens the Privacy Policy bottom sheet |
| Create account | `Button / Text Only` Primary, full width | Shows errors on the form, or goes to the Submitting state |
| Sign in | Text link | Goes to SCR-C-01 Sign in |
| X (on either sheet) | Icon button | Closes the sheet; form keeps its values |
| I agree (Terms sheet only) | Primary, full width | Closes the sheet (what it does to the checkbox is not decided, see gaps) |
| Start shopping (SCR-B-24) | Primary, full width | Goes to the catalog (SCR-B-02 Catalog and search) |

### 5. Navigation

```
SCR-C-01 Sign in --"Create one"--> SCR-B-01 Buyer registration
SCR-B-01 --Create account (valid)--> Submitting --> Code sent
        --> SCR-C-02 OTP verification (B1.2) --correct code--> SCR-B-24 Registration successful
SCR-B-24 --Start shopping--> SCR-B-02 Catalog and search
SCR-B-01 --back arrow or "Sign in"--> SCR-C-01 Sign in
SCR-B-01 --Terms or Privacy link--> sheet over SCR-B-01 --X / I agree--> SCR-B-01
```

### 6. Interactions

| When the user | The screen does | Ref |
|---|---|---|
| Taps a field | Field shows Focused state (2 px orange border); keyboard opens | Form Controls |
| Leaves a field | Field shows its error under it, or clears it | Form Controls note |
| Taps Create account | Every field with a problem shows its error at once; the screen stays on SCR-B-01 | AC-B-004 |
| Sees an error | What was typed stays in the fields | AC-B-004, NFRS-027 |
| Taps Show | Password text shows or hides | `Form / Password` |
| Taps "Terms and Conditions" or "Privacy Policy" | Bottom sheet rises with a black 40% scrim; the sheet content scrolls | Figma notes on 2871:3, 2871:71 |
| Taps X on a sheet, or I agree | Sheet closes; form is unchanged under it | Figma notes |
| Taps Create account with no errors | Button turns Disabled with "Creating account…" and cannot be tapped again | Submitting frame, NFRS-030 |
| Is in Testing Only mode | Code is shown on screen with the label "Simulated code (no email sent)" | AC-B-003, NFRS-036 |
| Taps Start shopping | Opens SCR-B-02 Catalog and search | AC-B-214 |

### 7. Validation feedback

| Case | Where it shows | Text | AC / SRS |
|---|---|---|---|
| Required field empty | Under that field, names it | e.g. "Enter your full name." | AC-B-004 |
| Bad email | Under Email | "Enter a valid email address, like name@email.com" | AC-B-004 |
| Bad mobile number | Under Mobile number | "Enter a mobile number like +63 000 000 0000." | AC-B-004, AC-B-008 |
| Email already used | Under Email, with a way to sign in | "This email already has an account. Sign in instead." | AC-B-005, FRS-B-008 |
| Mobile already used | Under Mobile number, with a way to sign in | not drawn | AC-B-005, FRS-B-008 |
| Under 18 | Under Date of birth; cannot continue | "You must be 18 or older to register." | AC-B-006, FRS-B-002 |
| Consent not ticked | Under the checkbox | "Agree to the Terms and Conditions and Privacy Policy to continue" | AC-B-006, FRS-B-007 |
| Password breaks rule | Under Password, shows the rule | "This password does not meet the password rule: [set in the SRS]." | AC-B-212 |
| Passwords differ | Under Confirm password | "The passwords do not match. Type the same password again." | AC-B-007 |

The screen stays on SCR-B-01 in every case above.

### 8. UI states

| State | Look | Frame |
|---|---|---|
| Default | Empty form; Create account enabled | 2513:13615 |
| Populated | All fields filled, box ticked | 2513:13730 |
| Field errors | Red borders and error lines; values kept | 2513:13638 |
| Email already registered | Error under Email | 2513:13661 |
| Consent not ticked | Checkbox in Error state | 2513:13684 |
| Passwords do not match | Confirm password in Error state | 2513:13707 |
| Under 18 | Date of birth in Error state | 2788:1130 |
| Submitting | Button Disabled, "Creating account…" | 2513:13753 |
| Code sent | Email notification shown over the form | 2513:13776 |
| Terms sheet / Privacy sheet | Bottom sheet over the form | 2871:7 / 2871:75 |
| Registration successful | Illustration, "You are registered", "Your account is ready. Start browsing construction materials from suppliers near you.", Start shopping | 2651:15252 |
| No connection | Use `Feedback / Page banner` Offline; keep typed values | not drawn for this screen (drawn on Sign in, 2513:13255) |

### 9. Gaps for this feature (screens and on-screen text only)

| # | Gap | Ref | Suggested next step |
|---|---|---|---|
| 1 | Password error text still shows "[set in the SRS]". | AC-B-212, FRS-B-005 | Put the final rule wording in the error text |
| 2 | No Privacy Notice is drawn above the fields; the design only links it in the checkbox line. | FRS-B-002, AC-B-006 | Add a notice block above the fields, or confirm the link is enough |
| 3 | Mobile field shows a fixed +63 prefix and "000 000 0000"; the stories show 09… and +639… examples. | AC-B-008, FRS-B-004 | Decide the field look and the example text |
| 4 | No "Mobile number already in use" state is drawn. | AC-B-005 | Draw the state |
| 5 | No error text drawn for a full name with wrong characters or length. | FRS-B-003 | Write the text |
| 6 | Not written: whether "I agree" on the Terms sheet also ticks the box. | Figma note 2871:3 | Decide |
| 7 | Terms and Privacy sheet text is placeholder (lorem ipsum). | AC-B-009 | Wait for final text |
| 8 | No frame shows the "Simulated code (no email sent)" label; Code sent shows a phone email notification. | AC-B-003, NFRS-036 | Draw the simulated-code display |
| 9 | Date of birth entry look (typed MM/DD/YYYY or a date picker) not set. | Default frame | Decide |
| 10 | Not shown: whether password fields stay filled after an error. | Form Controls note | Decide and show in Field errors frame |
| 11 | Labels: Registration successful lists AC-B-011 beside AC-B-214; some layer names still say "for the mobile number". | Figma labels | Clean up |
| 12 | No "No connection" state drawn for registration. | NFRS-033 | Reuse the Sign in banner pattern (2513:13255) |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
