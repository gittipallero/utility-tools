# Implementation Plan: Base64 Converter

**Branch**: `004-base64-converter` | **Date**: 2026-02-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-base64-converter/spec.md`

## Summary

Build a bi-directional Base64 encoding/decoding utility that allows users to encode plain text to Base64 and decode Base64 back to plain text. Supports URL-safe Base64 variant toggle, optional line wrapping (76 characters), and file upload for encoding binary files. Real-time conversion with copy-to-clipboard functionality.

**Technical Approach**: React 18+ functional component with TypeScript, integrated into the existing tab-based utility application. Pure client-side encoding/decoding using JavaScript's native `btoa()`/`atob()` for Base64 operations with UTF-8 handling via `TextEncoder`/`TextDecoder`. File uploads via File API with drag-and-drop support.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled)  
**Primary Dependencies**: React 18+ (existing), native JavaScript Base64/TextEncoder APIs, File API  
**Storage**: N/A (stateless conversion, React state only)  
**Testing**: Vitest + React Testing Library (existing test infrastructure)  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)  
**Project Type**: Single frontend web application (extending existing utility app)  
**Performance Goals**: Conversion results display within 100ms of input (SC-002); files under 10MB encode within 3 seconds (SC-011)  
**Constraints**: Client-side only; 10MB file size warning threshold  
**Scale/Scope**: Single user client-side app, adding 1 utility tab to existing app

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check

| Principle                        | Status  | Notes                                                                     |
| -------------------------------- | ------- | ------------------------------------------------------------------------- |
| I. Component-First Architecture  | ✅ Pass | Base64Converter component in `src/pages/utilities/Base64Converter/`       |
| II. Type Safety                  | ✅ Pass | TypeScript interfaces for encode/decode options, results, file info       |
| III. State Management Discipline | ✅ Pass | Local `useState` for input, mode, options; no global state needed         |
| IV. Testing Strategy             | ✅ Pass | Unit tests for encoding/decoding logic, component tests for UI            |
| V. Simplicity                    | ✅ Pass | Native Base64 APIs, no external libraries needed                          |

**Gate Result**: PASS - Proceed to implementation

### Design Decisions

| Decision              | Choice                          | Rationale                                                        |
| --------------------- | ------------------------------- | ---------------------------------------------------------------- |
| Base64 library        | Native `btoa()`/`atob()` + shim | Simpler; no dependency. UTF-8 handled via TextEncoder/Decoder    |
| URL-safe encoding     | Character replacement           | Replace +→-, /→_, remove padding. Standard approach              |
| Line wrapping         | String chunking                 | Simple regex split every 76 chars                                |
| File reading          | FileReader API                  | Browser-native, async, supports binary                           |
| Copy to clipboard     | Navigator Clipboard API         | Modern standard, widely supported                                |
| Drag and drop         | HTML5 Drag and Drop API         | Native browser support, no library needed                        |

## Project Structure

### Documentation (this feature)

```text
specs/004-base64-converter/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── types.ts         # Type contracts
├── checklists/
│   └── requirements.md  # Quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code Changes

```text
src/
├── services/
│   └── base64Converter/              # NEW: Base64 encoding/decoding business logic
│       ├── base64Converter.ts        # Pure encoding/decoding functions
│       ├── base64Converter.test.ts   # Unit tests for encoding/decoding logic
│       └── types.ts                  # Types specific to Base64 conversion
├── pages/
│   └── utilities/
│       └── Base64Converter/          # NEW: Base64 converter utility
│           ├── Base64Converter.tsx   # Main UI component
│           ├── Base64Converter.module.css
│           ├── index.ts              # Barrel export
│           └── components/           # Sub-components
│               ├── TextInput.tsx     # Text input/output areas
│               ├── TextInput.module.css
│               ├── FileUpload.tsx    # Drag-and-drop file upload
│               ├── FileUpload.module.css
│               ├── OptionsPanel.tsx  # Mode, URL-safe, line-wrap toggles
│               └── OptionsPanel.module.css
├── config/
│   └── tabs.ts                       # MODIFY: Register new utility tab
└── types/
    └── index.ts                      # MODIFY: Re-export Base64 converter types if needed
```

**Structure Decision**: Following constitution principle I (Component-First) - components must not contain business logic. Encoding/decoding logic resides in `src/services/base64Converter/` as pure functions. The UI component handles only presentation and user interaction, delegating all conversion to the service layer.

## Architecture

### Service Layer: `src/services/base64Converter/`

Pure functions with no side effects. Handles all business logic:

```text
base64Converter.ts
├── encodeToBase64(input: string, options: EncodeOptions): EncodeResult
├── decodeFromBase64(input: string, options: DecodeOptions): DecodeResult
├── encodeFileToBase64(file: File): Promise<FileEncodeResult>
├── toUrlSafe(base64: string): string
├── fromUrlSafe(urlSafeBase64: string): string
├── wrapLines(base64: string, lineLength: number): string
├── unwrapLines(wrappedBase64: string): string
├── validateBase64(input: string): ValidationResult
├── stringToUtf8Bytes(input: string): Uint8Array
└── utf8BytesToString(bytes: Uint8Array): string
```

**Characteristics**:

- Pure functions (no state, no side effects)
- Fully unit-testable in isolation
- No React dependencies
- All types co-located in `services/base64Converter/types.ts`

### UI Component: `src/pages/utilities/Base64Converter/`

Presentation-only component. Handles user interaction and display:

```text
Base64Converter.tsx
├── State (UI-only)
│   ├── input: string (raw user input)
│   ├── mode: 'encode' | 'decode' (current operation mode)
│   ├── urlSafe: boolean (URL-safe variant toggle)
│   ├── lineWrap: boolean (76-char line wrap toggle)
│   ├── fileInfo: FileInfo | null (uploaded file metadata)
│   ├── error: string | null (validation/conversion error)
│   └── copyFeedback: string | null (copy confirmation message)
├── Derived (via service calls)
│   ├── output ← encodeToBase64(input, options) or decodeFromBase64(input, options)
│   └── validation ← validateBase64(input) when decoding
└── Render
    ├── OptionsPanel (mode toggle, URL-safe, line-wrap)
    ├── TextInput (input area with placeholder)
    ├── FileUpload (drag-and-drop zone, visible in encode mode)
    ├── Output area (result with copy button)
    └── Error display (validation errors)
```

**Characteristics**:

- No business logic (delegates to service)
- Manages only UI state (input, options, feedback)
- Calls service functions for all encoding/decoding
- Renders results from service responses

### Base64 Encoding Reference

| Variant      | Alphabet                                  | Padding | Use Case                    |
| ------------ | ----------------------------------------- | ------- | --------------------------- |
| Standard     | A-Z, a-z, 0-9, +, /                       | =       | General purpose, MIME       |
| URL-safe     | A-Z, a-z, 0-9, -, _                       | Optional| URLs, filenames, JWT        |

### UTF-8 Encoding Flow

```text
Text Input → TextEncoder → Uint8Array → btoa() wrapper → Base64 Output
Base64 Input → atob() wrapper → Uint8Array → TextDecoder → Text Output
```

**Why UTF-8 handling is needed**: Native `btoa()`/`atob()` only handles Latin-1 (ISO-8859-1) characters. For Unicode support, we encode text to UTF-8 bytes first, then Base64 encode those bytes.

### File Upload Flow

```text
File Drop/Select → FileReader.readAsArrayBuffer() → Uint8Array → Base64 encode → Output
                                                  ↓
                                         Display file info (name, size)
```

### Line Wrapping

| Setting  | Output Format                                              |
| -------- | ---------------------------------------------------------- |
| Disabled | `SGVsbG8sIFdvcmxkIQ==` (single line)                       |
| Enabled  | Lines wrapped at 76 characters with `\n` separator (MIME)  |

## Functional Requirements Mapping

| Requirement | Implementation                                                      |
| ----------- | ------------------------------------------------------------------- |
| FR-001      | Textarea input with placeholder text                                |
| FR-002      | Mode toggle buttons (Encode/Decode)                                 |
| FR-003      | `encodeToBase64()` called when mode is 'encode'                     |
| FR-004      | `decodeFromBase64()` called when mode is 'decode'                   |
| FR-005      | Conversion on input change (real-time)                              |
| FR-006      | Copy button using `navigator.clipboard.writeText()`                 |
| FR-007      | `validateBase64()` returns error message for invalid input          |
| FR-008      | Mode indicator styling (active state on toggle buttons)             |
| FR-009      | UTF-8 encoding via `TextEncoder`/`TextDecoder`                      |
| FR-010      | `input.trim()` before processing in decode mode                     |
| FR-011      | Placeholder text: "Enter text to encode..." / "Paste Base64..."    |
| FR-012      | Register in `tabs.ts` with path `/utility/base64-converter`         |
| FR-013      | URL-safe toggle checkbox                                            |
| FR-014      | `toUrlSafe()` / `fromUrlSafe()` character replacement               |
| FR-015      | Line-wrap toggle checkbox                                           |
| FR-016      | `wrapLines(output, 76)` when line-wrap enabled                      |
| FR-017      | `unwrapLines(input)` to strip line breaks before decoding           |
| FR-018      | File input element with accept="*/*"                                |
| FR-019      | Drag-and-drop zone with visual feedback                             |
| FR-020      | Display `file.name` and `file.size` after upload                    |
| FR-021      | Size check with warning UI when `file.size > 10MB`                  |

## Complexity Tracking

> No constitution violations identified. Simple utility following established patterns.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| None      | N/A        | N/A                                  |

## Next Steps

Run `/speckit.tasks` to generate the task breakdown for implementation.
