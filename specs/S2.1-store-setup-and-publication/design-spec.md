## S2.1 Store Setup and Publication

| Item | Value |
|---|---|
| SRS | FR-SC-S-010 |
| User story | US-S-006 Create and Edit Store; US-S-007 Publish Store |
| Acceptance criteria | AC-S-041 to AC-S-044, AC-S-046 to AC-S-049 |
| Figma block | STORY US-S-006 [2522:15650](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15650), STORY US-S-007 [2522:15655](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15655) |

### 1. Screens and states (SCR-S-03 Store setup)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Default | [2513:22411](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22411) | Banner "Finish these to publish"; Store details; Business permit (on file, expiry, Upload new permit); Business address; Operating hours; Delivery or pickup choice; Delivery settings | AC-S-041, AC-S-044, AC-S-015 |
| Required field missing | [2513:22533](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22533) | Message under each missing field; "Add at least one service area." | AC-S-047 |
| Published | [2513:22623](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22623) | "Your store is live" · "Buyers can now find ABC Hardware Store and order from you."; Shown to buyers; View store as a buyer | AC-S-046 |
| Unpublish store | [2513:22573](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-22573) | "Store unpublished. Buyers cannot see it. Open orders continue until finished." | AC-S-048 |

### 2. Fields and buttons

| Control | Component | Text on screen |
|---|---|---|
| Store details, address, hours | `Form / Text field` | |
| Business permit | `Form / File upload` | "Upload new permit" |
| Delivery or pickup | `Form / Radio card` | Delivery · Pickup · Delivery and pickup; "Set once for your whole store." |
| Lead time | number field | whole days 0 to 14 |
| Publish / Unpublish | Primary / Secondary | labels not read |
| View store as a buyer | Link | |

### 3. Navigation

```
SCR-S-13 --button--> SCR-S-03 --Add service area--> S3.1 --Save--> SCR-S-03
SCR-S-03 --Publish--> Published --View store as a buyer--> SCR-B-03
Bottom bar Store -> SCR-S-03
```

### 4. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Publish, Unpublish and Save button labels not read. | Figma |
| 2 | Permit expired state for the supplier is described on the Default; no separate frame. | AC-S-049 |
| 3 | Lead time error text (whole days 0 to 14) not read. | AC-S-047 |
| 4 | Sticker bottom bar has Messages tab; Messaging is Future Release. | SRS v7 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.

### Connected banner upload

Store details includes Banner (optional) between Logo and Business permit. It uses the shared dashed upload control and accepts PNG/JPEG up to 5 MB. Upload shows a wide preview; Save store links the uploaded banner to the store. Switching tabs reloads the saved banner. A replacement remains a draft until Save store succeeds. Upload/preview failures show inline errors and preserve the previous saved banner. The buyer store page displays the saved banner when present. Banner is optional for publication.

Logo and banner previews include an accessible X button in the upper-right corner. Removing an image clears the draft preview and resets the upload control; Save store persists the removal. Leaving without saving retains the previously saved image. The underlying storage object is retained; removal clears the store's image reference.

View saved permit opens an in-app modal over Store setup. Its upper-right X closes the preview without deleting the permit or changing the form. Android Back also closes it. Images use a contained image preview; PDFs use a locally bundled PDF.js renderer inside the Expo-compatible WebView, with scrolling, page batches, loading feedback and retry. Closing/retrying obtains a fresh signed file URL on the next open. No external document-viewer service receives the private file URL. Regenerate the bundled runtime with `npm run bundle:permit-viewer` after upgrading PDF.js.
