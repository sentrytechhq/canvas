## S1.2 Login and Email Code Verification

Approved sign-in revision, 22 November 2026. Both Buyer and Seller sign in with email, password and email OTP. Sign-in has its own ten-send/account/rolling-15-minute budget; the other OTP flows share their existing three-send budget. Codes expire in five minutes and resend waits 60 seconds. Five wrong sign-in codes across replacements or devices within 15 minutes trigger a 15-minute account cooldown. Successful sign-in verification starts a new failure sequence. Remember me grants up to 30 days from verification, with secure device storage and refresh. Ordinary sessions retain eight hours maximum and 30 minutes inactivity. Remembered sessions survive inactivity until absolute expiry or revocation. Logout revokes the current session; credential changes and recovery revoke existing Canvas sessions.



| Item | Value |
|---|---|
| SRS | FR-SC-S-004 |
| User story | US-S-002 Supplier Login with OTP Verification (no frames; shares US-B-002) |
| Acceptance criteria | AC-S-018 to AC-S-020, AC-S-022 to AC-S-024 (AC-S-021 is 2nd Semester) |
| Figma block | Shared with B1.2: STORY US-B-002 [2522:15472](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15472) |

Same screens as B1.2. Use the Seller tab on SCR-C-01 ([2513:13139](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-13139) Buyer tab, [2634:15378](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2634-15378) Seller tab) and SCR-C-02 OTP verification (frames in B1.2). After Verify the supplier goes to the supplier home, shown in Figma as "supplier Account status" SCR-S-13.

### Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | The US-S-002 block has no frames of its own; labels AC-S-018 to AC-S-024 sit on the buyer frames. | Figma |
| 2 | Where a supplier lands after Verify is not drawn clearly (home vs Account status). | Figma note 2513:13306 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
