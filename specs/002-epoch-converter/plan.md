# Implementation Plan: Epoch Time Converter

**Branch**: `002-epoch-converter` | **Date**: 2026-02-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-epoch-converter/spec.md`

## Summary

Build a bi-directional epoch time converter utility that converts between Unix timestamps and human-readable date/time formats. Supports auto-detection of seconds vs milliseconds format, displays output in both ISO 8601 and locale-friendly formats, and provides real-time conversion as users type.

**Technical Approach**: React 18+ functional component with TypeScript, integrated into the existing tab-based utility application. Pure client-side conversion using JavaScript's native `Date` API and `Intl.DateTimeFormat` for locale-aware formatting. No external dependencies required beyond React.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled)  
**Primary Dependencies**: React 18+ (existing), native JavaScript Date/Intl APIs  
**Storage**: N/A (stateless conversion, React state only)  
**Testing**: Vitest + React Testing Library (existing test infrastructure)  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)  
**Project Type**: Single frontend web application (extending existing utility app)  
**Performance Goals**: Conversion results display within 100ms of input (SC-002)  
**Constraints**: Support epoch values from year 1970 to 2100 (SC-004)  
**Scale/Scope**: Single user client-side app, adding 1 utility tab to existing app

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Design Check

| Principle                        | Status  | Notes                                                                   |
| -------------------------------- | ------- | ----------------------------------------------------------------------- |
| I. Component-First Architecture  | ✅ Pass | EpochConverter component in `src/pages/utilities/EpochConverter/`       |
| II. Type Safety                  | ✅ Pass | TypeScript interfaces for conversion state, explicit input/output types |
| III. State Management Discipline | ✅ Pass | Local `useState` for input values and conversion mode; no global state  |
| IV. Testing Strategy             | ✅ Pass | Unit tests for conversion logic, component tests for UI interactions    |
| V. Simplicity                    | ✅ Pass | Native Date API, no external date libraries needed                      |

**Gate Result**: PASS - Proceed to implementation

### Design Decisions

| Decision                               | Choice                        | Rationale                                                        |
| -------------------------------------- | ----------------------------- | ---------------------------------------------------------------- |
| Date library                           | Native `Date` + `Intl`        | Simpler; no dependency. Sufficient for epoch conversion use case |
| State structure                        | Single component state        | Conversions are independent; no shared state needed              |
| Input mechanism for reverse conversion | Native `datetime-local` input | Browser-native, accessible, no custom date picker dependency     |
| Format disambiguation UI               | Radio button toggle           | Simple, clear, no ambiguity in user intent                       |

## Project Structure

### Documentation (this feature)

```text
specs/002-epoch-converter/
├── spec.md              # Feature specification
├── plan.md              # This file
├── checklists/
│   └── requirements.md  # Quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code Changes

```text
src/
├── services/
│   └── epochConverter/              # NEW: Conversion business logic
│       ├── epochConverter.ts        # Pure conversion functions
│       ├── epochConverter.test.ts   # Unit tests for conversion logic
│       └── types.ts                 # Types specific to epoch conversion
├── pages/
│   └── utilities/
│       └── EpochConverter/          # NEW: Epoch converter utility
│           ├── EpochConverter.tsx   # UI component (presentation only)
│           ├── EpochConverter.module.css
│           └── EpochConverter.test.tsx
├── config/
│   └── tabs.ts                      # MODIFY: Register new utility tab
└── types/
    └── index.ts                     # MODIFY: Re-export epoch converter types
```

**Structure Decision**: Following constitution principle I (Component-First) - components must not contain business logic. Conversion logic resides in `src/services/epochConverter/` as pure functions. The UI component handles only presentation and user interaction, delegating all conversions to the service layer.

## Architecture

### Service Layer: `src/services/epochConverter/`

Pure functions with no side effects. Handles all business logic:

```text
epochConverter.ts
├── detectEpochFormat(input: string): EpochFormat | null
├── epochToDate(input: string, format: EpochFormat): EpochToDateResult
├── dateToEpoch(date: Date): DateToEpochResult
├── formatDateForDisplay(date: Date): FormattedDateOutput
├── validateEpochInput(input: string): ValidationResult
└── getUserTimezone(): string
```

**Characteristics**:

- Pure functions (no state, no side effects)
- Fully unit-testable in isolation
- No React dependencies
- All types co-located in `services/epochConverter/types.ts`

### UI Component: `src/pages/utilities/EpochConverter/`

Presentation-only component. Handles user interaction and display:

```text
EpochConverter.tsx
├── State (UI-only)
│   ├── epochInput: string (raw user input)
│   ├── dateTimeInput: string (datetime-local value)
│   ├── inputTimezone: 'utc' | 'local'
│   └── formatOverride: 'seconds' | 'milliseconds' | null
├── Derived (via service calls)
│   ├── detectedFormat ← detectEpochFormat(epochInput)
│   ├── conversionResult ← epochToDate(epochInput, format)
│   ├── formattedOutput ← formatDateForDisplay(result.date)
│   └── reverseResult ← dateToEpoch(parsedDate)
└── Render
    ├── Epoch → Date section
    └── Date → Epoch section
```

**Characteristics**:

- No business logic (delegates to service)
- Manages only UI state (inputs, selections)
- Calls service functions for all conversions
- Renders results from service responses

### Conversion Logic

| Input Type         | Detection      | Output                                    |
| ------------------ | -------------- | ----------------------------------------- |
| 10 digits or fewer | Seconds        | Convert directly                          |
| 13 digits          | Milliseconds   | Convert directly                          |
| 11-12 digits       | Ambiguous      | Show format selector, require user choice |
| 14+ digits         | Truncate to ms | Convert first 13 digits as milliseconds   |
| Non-numeric        | Invalid        | Show error message                        |
| Negative           | Pre-1970 date  | Convert to date before Unix epoch         |

### Output Formats

| Display | ISO 8601 Example                | Locale Example                       |
| ------- | ------------------------------- | ------------------------------------ |
| UTC     | `2021-01-01T00:00:00.000Z`      | `January 1, 2021 at 12:00:00 AM UTC` |
| Local   | `2021-01-01T02:00:00.000+02:00` | `January 1, 2021 at 2:00:00 AM EET`  |

## Functional Requirements Mapping

| Requirement | Implementation                                                       |
| ----------- | -------------------------------------------------------------------- |
| FR-001      | Text input with `type="text"` for epoch value                        |
| FR-002      | Display UTC in ISO 8601 + `Intl.DateTimeFormat` locale format        |
| FR-003      | Display local time using browser timezone + `Intl.DateTimeFormat`    |
| FR-004      | Digit count detection: ≤10 → seconds, 13 → milliseconds              |
| FR-004a     | Conditional UI: show radio buttons when 11-12 digits detected        |
| FR-005      | `onChange` handler with immediate state update and conversion        |
| FR-006      | Validation: numeric check, range check, display error message        |
| FR-007      | Clear labels: "UTC" and "Local Time" section headers                 |
| FR-008      | Show timezone via `Intl.DateTimeFormat` with `timeZoneName: 'short'` |
| FR-009      | `<input type="datetime-local">` for reverse conversion input         |
| FR-010      | Display both seconds and milliseconds in output section              |
| FR-011      | Radio buttons: "Input is UTC" / "Input is Local Time"                |

## Complexity Tracking

> No constitution violations identified. Simple utility following established patterns.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| None      | N/A        | N/A                                  |

## Next Steps

Run `/speckit.tasks` to generate the task breakdown for implementation.
