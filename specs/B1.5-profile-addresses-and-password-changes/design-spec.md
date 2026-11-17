## B1.5 Profile Addresses and Password Changes

| Item | Value |
|---|---|
| SRS | FR-SC-B-006 |
| User story | US-B-005 Manage My Account and Data (profile, addresses and password parts only) |
| Acceptance criteria | AC-B-029, AC-B-032, AC-B-035 to AC-B-037 |
| Figma block | STORY US-B-005 [2522:15487](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15487) |
| Not in Release 1 | Download my data (AC-B-030) and Delete account (AC-B-031, AC-B-033, AC-B-034, AC-B-038) are Future Release in SRS v7. Their frames are listed in section 6. |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-B-13 Account | Default | [2513:21791](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21791) | Top bar "Account Settings"; rows: Manage my profile, Saved addresses, Change password, Privacy Policy, Terms and Conditions; Sign out; bottom bar (Account active) | AC-B-032 |
| SCR-B-13 | Edit profile | [2513:21896](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21896) | Full name, Mobile number, Email, helper text, Save profile, Cancel | AC-B-029 |
| SCR-B-13 | Email already used | [2688:169](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2688-169) | Email in Error | AC-B-037 |
| SCR-B-13 | Change password, wrong current password | [2513:21918](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21918) | Current password in Error; fields cleared | AC-B-035 |
| SCR-B-13 | Password breaks the rule | [2513:21955](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21955) | New password in Error | AC-B-035 |
| SCR-B-13 | Password changed | [2513:21936](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21936) | Success toast | AC-B-035 |
| SCR-B-15 Saved addresses | Empty | [2595:15294](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15294) | "Add new" row, "Save your favorite places" | AC-B-032 |
| SCR-B-16 Find address | Default | [2595:15341](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15341) | Red pin and search bar, "Type to search for an address" | AC-B-032 |
| SCR-B-16 / 17 header | Both | (same frames) | White header row (17 Nov 2026 build note): back arrow, red pin, search icon and "Search address" in one row, no title, no grey page behind the results. Behavior unchanged. | AC-B-032 |
| SCR-B-17 Find address | Results | [2595:15395](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15395) | List of matching addresses | AC-B-032 |
| SCR-B-18 Confirm address | Bottom sheet | [2595:15469](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2595-15469) | "Are you sure this is the right address?" Back / Yes | AC-B-032 |
| SCR-B-19 Add to saved places | Default | [2596:15279](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15279) | Form with address prefilled | AC-B-032 |
| SCR-B-20 Add to saved places | Required field missing | [2596:15365](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15365) | Name, Contact name, Contact number in Error | AC-B-032 |
| SCR-B-21 Saved addresses | With entry | [2596:15483](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15483) | Entry with pin, name, address (ellipsis), trash; toast "Address saved." | AC-B-036 |
| SCR-B-22 Delete saved address | Confirm | [2596:15540](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2596-15540) | "Are you sure you want to delete this saved address?" Go back / Yes | AC-B-032 |

### 2. Fields and buttons

| Screen | Control | Component | Text on screen |
|---|---|---|---|
| Edit profile | Full name | `Form / Text field` | "Full name" |
| Edit profile | Mobile number | `Form / Mobile number` | "Mobile number", +63 |
| Edit profile | Email | `Form / Text field` | "Email", helper "A changed email needs a code sent to the new address first" |
| Edit profile | Save profile / Cancel | Primary / Secondary | "Save profile" · "Cancel" |
| Change password | Current password, New password, Confirm new password | `Form / Password` | placeholders "Create a password", "Type it again" |
| Add to saved places | Name | `Form / Text field` | placeholder "Home, Site office…" (required) |
| Add to saved places | Address | `Form / Text field` Filled | prefilled from Find address |
| Add to saved places | Address details | `Form / Text field` | "Floor, unit number" |
| Add to saved places | Delivery note | `Form / Text field` | "Note for delivery" |
| Add to saved places | Landmark (optional) | `Form / Text field` | "Nearby landmark" |
| Add to saved places | Contact name | `Form / Text field` | "Full name" (required) |
| Add to saved places | Contact number | `Form / Text field` | "+63 000 000 0000" (required) |
| Add to saved places | Save address / Cancel | Primary / Secondary | "Save address" · "Cancel" |
| Confirm address sheet | Back / Yes | Secondary / Primary | "Back" · "Yes" |
| Delete address dialog | Go back / Yes | Secondary / Primary | "Go back" · "Yes" |

### 3. Navigation

```
Bottom bar Account -> SCR-B-13 Account Settings
  Manage my profile -> Edit profile --Save (email changed)--> SCR-C-02 OTP verification -> back to Account
  Change password -> Change password form --Save--> stays, toast
  Saved addresses -> SCR-B-15 --Add new--> SCR-B-16 Find address --type--> SCR-B-17 --tap result--> SCR-B-18 sheet --Yes--> SCR-B-19 --Save address--> SCR-B-21 with toast
  SCR-B-21 --trash--> SCR-B-22 dialog --Yes--> SCR-B-15/21 updated
  Privacy Policy / Terms and Conditions -> policy document
  Sign out -> B1.4
```

### 4. Interactions

| When the user | The screen does |
|---|---|
| Saves a profile with a changed email | Opens the code screen for the new email before saving |
| Saves a changed mobile number only | Saves without a code |
| Enters a wrong current password | Error under Current password; all password fields are cleared |
| Changes password successfully | Stays signed in; success toast |
| Types in Find address | Results list updates under the search bar |
| Taps a result | Confirm address sheet over a scrim |
| Saves with a required field empty | Errors "Required" under each missing field |
| Taps the trash icon | Centered confirm dialog |

### 5. Messages on screen

| Case | Text |
|---|---|
| Email used | "This email is already used by another account. Use a different email." |
| Wrong current password | "That password is not right. Try again." |
| Rule broken | "Follow the password rule: [set in the SRS]. Your password was not saved." |
| Password changed | "Password changed. You stay signed in." |
| Required field | "Required" |
| Address saved | "Address saved." |
| Confirm address | "Are you sure this is the right address?" |
| Delete address | "Are you sure you want to delete this saved address?" |

### 6. Frames drawn for later releases (do not build in Release 1)

| State | Frame | Ref |
|---|---|---|
| Data file ready | [2513:21843](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21843) | AC-B-030 |
| Delete confirm | [2513:21973](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-21973) | AC-B-034 |
| Delete blocked | [2513:22033](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22033) | AC-B-033 |
| Delete blocked · Refund on hold | [2688:239](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2688-239) | AC-B-038 |

### 7. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Account Default still shows "Download my data" and "Delete account" rows. Hide them in Release 1 or mark them. | SRS Deferred scope |
| 2 | Password rule text "[set in the SRS]" still in the error. | FRS-B-005 |
| 3 | The Password changed frame still shows Current password in Error. | Figma 2513:21936 |
| 4 | Toast position: note says "at the top"; sticker rule says bottom, above the bottom bar. | System Feedback |
| 5 | No edit flow for an existing saved address is drawn (only add and delete). | AC-B-032 |
| 6 | Two states are both named "Account · Default" in Figma (2513:21787 and 2513:21839). | Figma names |
| 7 | Some Account frames show a "Messages" tab; Messaging is Future Release. | SRS Deferred scope |
| 8 | Find address screens have no loading, no-results or no-connection state. | NFRS-033 |

## B2. Product Browsing

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
