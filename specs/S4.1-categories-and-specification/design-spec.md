## S4.1 Categories and Specification

| Item | Value |
|---|---|
| SRS | FR-SC-S-015 |
| User story | US-S-012 Assign and Organize Products by Category |
| Acceptance criteria | AC-S-076 to AC-S-082 |
| Figma block | STORY US-S-012 [2522:15680](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2522-15680) |

### 1. Screens and states (SCR-S-06 Product form)

| State | Frame | What shows | Ref |
|---|---|---|---|
| Required specification empty | [2513:23202](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23202) | "Specification: Finish"; hint "Pick an existing value or add a new one."; error "Add the new value or pick an existing one." | AC-S-062, AC-S-076 |
| Specification value entry | [2513:23154](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2513-23154) | Typing "Mat" lists matching existing values; note "A new value is shared with other suppliers and cannot be renamed or deleted later." | AC-S-080, AC-S-079 |
| Number specification error | [2743:17156](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17156) | "Specification: Diameter" · "Enter a number. The unit is fixed." | AC-S-078 |
| New value rejected | [2743:17004](https://www.figma.com/design/MaqDL8Nk9ToODXvMnTAwMX/Canvas---Design-System?node-id=2743-17004) | "New value: 57 characters. Shorten it, or pick an existing value." | AC-S-082 |

### 2. Fields and buttons

| Control | Component | Note |
|---|---|---|
| Category, item type | `Form / Dropdown` | |
| Choice specification | `Form / Text field` with suggestion list | existing values first, then add new |
| Number specification | `Form / Text field`, fixed unit shown | |

### 3. Gaps

| # | Gap | Ref |
|---|---|---|
| 1 | Wording for a blank value and an offensive word was not read from the frames. | AC-S-082 |
| 2 | The number range message is cut in the read; check the full text. | AC-S-078 |

Shared style: [style-guide.md](../../docs/style-guide.md) Part A.
