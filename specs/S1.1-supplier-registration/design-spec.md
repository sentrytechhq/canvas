## S1.1 Supplier Registration

| Item | Value |
|---|---|
| SRS | FR-SC-S-001 (FR-SC-S-002 OCR and FR-SC-S-003 Admin decisions are 2nd Semester) |
| User story | US-S-001 Supplier Registration |
| Acceptance criteria | AC-S-001 to AC-S-008, AC-S-013 to AC-S-017, AC-S-158 to AC-S-160 |
| Figma block | STORY US-S-001 [2522:15625](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15625) |

### 1. Screens and states

| Screen | State | Frame | What shows | Ref |
|---|---|---|---|---|
| SCR-S-01 Supplier registration | Default | [2513:22134](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22134) | "Tell us about your business"; business email, date of birth, password, store name, mobile number; permit upload with expiry date; supplier terms agreement; Submit application | AC-S-001, AC-S-013, AC-S-014 |
| SCR-S-01 | Field errors | [2513:22159](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22159) | Email and mobile already used, store name taken, past expiry date | AC-S-005, AC-S-016 |
| SCR-S-01 | Password errors | [2747:41575](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2747-41575) | Password rule error and passwords do not match | AC-S-159, AC-S-158 |
| SCR-S-01 | Terms not ticked | [2513:22185](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22185) | "Please tick the agreement to continue" | AC-S-006 |
| SCR-S-01 | Wrong file type | [2513:22214](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22214) | Message under the upload asks for an accepted type | none |
| SCR-S-01 | Upload in progress | [2513:22239](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22239) | Progress shows; Submit stays off until done | AC-S-007 |
| SCR-S-01 | Submitting | [2513:22264](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22264) | Button Disabled "Submitting application" | AC-S-004 |
| SCR-S-01 | Under 18 | [2788:1218](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2788-1218) | Error under Date of birth | AC-S-006 |
| SCR-S-01 | Code sent | [2729:5315](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2729-5315) | Email notification with the code (simulated in prototype) | AC-S-017 |
| SCR-S-01 | Supplier Terms and Conditions sheet | [2874:12391](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2874-12391) | Bottom sheet with I agree | none |
| SCR-S-01 | Privacy Policy sheet | [2874:12442](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2874-12442) | Bottom sheet, X only | none |
| SCR-C-02 OTP verification | shared | see B1.2 | same screen | AC-S-019 |
| SCR-S-13 Registration successful | Default | [2652:15848](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2652-15848) | "You are registered" · "Your seller account is ready. Set up your store so buyers can find your products." · "Status: Active (auto-approved)" | AC-S-160 |

Frames drawn for 2nd Semester (do not build in Release 1): SCR-S-02 Account status · Rejected [2513:22355](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22355) (AC-S-009), Suspended [2513:22377](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22377) (AC-S-010).

### 2. Fields and buttons

| Control | Component | Note |
|---|---|---|
| Business email, store name, date of birth | `Form / Text field` | |
| Mobile number | `Form / Mobile number` | as B1.1 |
| Password, confirm | `Form / Password` | |
| Business permit | `Form / File upload` + expiry date field | PDF, PNG or JPEG |
| Agreement | `Form / Checkbox` | Supplier Terms and Conditions and Privacy Policy as links |
| Submit application | Primary, full width | "Submit application" |

### 3. Navigation

```
SCR-C-01 Seller tab --Create one--> SCR-S-01 --Submit--> Code sent --> SCR-C-02 --Verify--> SCR-S-13 --button--> SCR-S-03 Store setup (S2.1)
SCR-S-01 terms or privacy link --> sheet --X / I agree--> SCR-S-01
```

### 4. Messages on screen

| Case | Text |
|---|---|
| Terms not ticked | "Please tick the agreement to continue" |
| Under 18 | "You must be 18 or older to register." (as buyer; confirm in frame) |
| Permit privacy line | "Only you and authorized Canvas team members can see your permit." |

### 5. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Field error texts, wrong file type text and upload progress text not read from the frames; copy from Figma. | Figma |
| 2 | Terms wording is placeholder (lorem ipsum). | AC-S-013 |
| 3 | The button on SCR-S-13 reads as a store-setup button; label not read. | AC-S-160 |
| 4 | Supplier mobile, email "business email" naming differs from buyer "Email". | NFRS-024 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
