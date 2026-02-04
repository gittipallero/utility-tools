# Implementation Plan: JWT Converter

**Branch**: `003-jwt-converter` | **Date**: 2026-02-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-jwt-converter/spec.md`

## Summary

Build a JWT (JSON Web Token) decoder utility that allows users to paste a JWT token and view its decoded header, payload, and signature components. The tool validates token structure, displays all IANA registered claims with human-readable labels, shows timestamps in both local and UTC formats, and provides copy-to-clipboard functionality. Includes a "Try Example" button for learning/testing.

**Technical Approach**: React 18+ functional component with TypeScript, integrated into the existing tab-based utility application. Pure client-side decoding using JavaScript's native `atob()` for base64url decoding and JSON parsing. No external JWT libraries required - decoding is straightforward string manipulation.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled)  
**Primary Dependencies**: React 18+ (existing), native JavaScript base64/JSON APIs  
**Storage**: N/A (stateless decoding, React state only)  
**Testing**: Vitest + React Testing Library (existing test infrastructure)  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)  
**Project Type**: Single frontend web application (extending existing utility app)  
**Performance Goals**: Decoding results display within 1 second of input (SC-001)  
**Constraints**: Client-side only; no signature verification (requires secret key)  
**Scale/Scope**: Single user client-side app, adding 1 utility tab to existing app

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Design Check

| Principle                        | Status  | Notes                                                                |
| -------------------------------- | ------- | -------------------------------------------------------------------- |
| I. Component-First Architecture  | ✅ Pass | JwtConverter component in `src/pages/utilities/JwtConverter/`        |
| II. Type Safety                  | ✅ Pass | TypeScript interfaces for decoded token, claims, validation results  |
| III. State Management Discipline | ✅ Pass | Local `useState` for input and decoded state; no global state needed |
| IV. Testing Strategy             | ✅ Pass | Unit tests for decoding logic, component tests for UI interactions   |
| V. Simplicity                    | ✅ Pass | Native base64 decoding, no external JWT library needed               |

**Gate Result**: PASS - Proceed to implementation

### Design Decisions

| Decision          | Choice                       | Rationale                                                    |
| ----------------- | ---------------------------- | ------------------------------------------------------------ |
| JWT library       | Native `atob()` + JSON.parse | Simpler; no dependency. JWT decoding is just base64 + JSON   |
| Claims labeling   | Static lookup map            | IANA claims are well-defined; no runtime lookup needed       |
| Timestamp display | `Intl.DateTimeFormat`        | Browser-native, locale-aware, timezone support built-in      |
| Copy to clipboard | Navigator Clipboard API      | Modern standard, widely supported                            |
| Sample token      | Static constant              | No generation needed; pre-defined example with common claims |

## Project Structure

### Documentation (this feature)

```text
specs/003-jwt-converter/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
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
│   └── jwtConverter/                # NEW: JWT decoding business logic
│       ├── jwtDecoder.ts            # Pure decoding functions
│       ├── jwtDecoder.test.ts       # Unit tests for decoding logic
│       ├── claimsRegistry.ts        # IANA claims lookup map
│       └── types.ts                 # Types specific to JWT conversion
├── pages/
│   └── utilities/
│       └── JwtConverter/            # NEW: JWT converter utility
│           ├── JwtConverter.tsx     # UI component (presentation only)
│           ├── JwtConverter.module.css
│           ├── JwtConverter.test.tsx
│           └── components/          # Sub-components
│               ├── TokenInput.tsx   # Input area with "Try Example" button
│               ├── DecodedSection.tsx # Displays header/payload/signature
│               └── ClaimRow.tsx     # Individual claim with label
├── config/
│   └── tabs.ts                      # MODIFY: Register new utility tab
└── types/
    └── index.ts                     # MODIFY: Re-export JWT converter types
```

**Structure Decision**: Following constitution principle I (Component-First) - components must not contain business logic. Decoding logic resides in `src/services/jwtConverter/` as pure functions. The UI component handles only presentation and user interaction, delegating all decoding to the service layer.

## Architecture

### Service Layer: `src/services/jwtConverter/`

Pure functions with no side effects. Handles all business logic:

```text
jwtDecoder.ts
├── decodeJwt(token: string): JwtDecodeResult
├── validateJwtStructure(token: string): ValidationResult
├── decodeBase64Url(input: string): string
├── parseJsonSafely(input: string): object | null
├── getClaimLabel(claimKey: string): string | null
├── formatTimestamp(epoch: number): TimestampDisplay
├── isTokenExpired(payload: JwtPayload): boolean
└── getSampleToken(): string

claimsRegistry.ts
├── IANA_CLAIMS: Record<string, ClaimDefinition>
└── getClaimDefinition(key: string): ClaimDefinition | null
```

**Characteristics**:

- Pure functions (no state, no side effects)
- Fully unit-testable in isolation
- No React dependencies
- All types co-located in `services/jwtConverter/types.ts`

### UI Component: `src/pages/utilities/JwtConverter/`

Presentation-only component. Handles user interaction and display:

```text
JwtConverter.tsx
├── State (UI-only)
│   ├── tokenInput: string (raw user input)
│   └── copyFeedback: string | null (copy confirmation message)
├── Derived (via service calls)
│   ├── decodeResult ← decodeJwt(tokenInput)
│   ├── validationResult ← validateJwtStructure(tokenInput)
│   └── isExpired ← isTokenExpired(payload)
└── Render
    ├── TokenInput (textarea + "Try Example" button)
    ├── ValidationStatus (valid/invalid/expired badges)
    ├── DecodedSection (header)
    ├── DecodedSection (payload with labeled claims)
    └── DecodedSection (signature)
```

**Characteristics**:

- No business logic (delegates to service)
- Manages only UI state (input, copy feedback)
- Calls service functions for all decoding
- Renders results from service responses

### JWT Structure Reference

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
└───────── Header ─────────┘ └─────────────────── Payload ─────────────────────┘ └─────────── Signature ──────────┘
```

| Segment   | Content                              | Decoding Process                 |
| --------- | ------------------------------------ | -------------------------------- |
| Header    | `{"alg":"HS256","typ":"JWT"}`        | base64url decode → JSON parse    |
| Payload   | `{"sub":"123...","name":"John",...}` | base64url decode → JSON parse    |
| Signature | Binary data (base64url encoded)      | Display as-is (no decode needed) |

### IANA Registered Claims (Subset)

| Claim Key        | Human-Readable Label    | Category |
| ---------------- | ----------------------- | -------- |
| `iss`            | Issuer                  | Core     |
| `sub`            | Subject                 | Core     |
| `aud`            | Audience                | Core     |
| `exp`            | Expiration Time         | Core     |
| `nbf`            | Not Before              | Core     |
| `iat`            | Issued At               | Core     |
| `jti`            | JWT ID                  | Core     |
| `name`           | Full Name               | Profile  |
| `given_name`     | Given Name              | Profile  |
| `family_name`    | Family Name             | Profile  |
| `email`          | Email Address           | Profile  |
| `email_verified` | Email Verified          | Profile  |
| `phone_number`   | Phone Number            | Profile  |
| `address`        | Address                 | Profile  |
| `birthdate`      | Birthdate               | Profile  |
| `zoneinfo`       | Timezone                | Profile  |
| `locale`         | Locale                  | Profile  |
| `updated_at`     | Last Updated            | Profile  |
| `azp`            | Authorized Party        | OIDC     |
| `nonce`          | Nonce                   | OIDC     |
| `auth_time`      | Authentication Time     | OIDC     |
| `acr`            | Auth Context Class Ref  | OIDC     |
| `amr`            | Auth Methods References | OIDC     |
| `cnf`            | Confirmation            | RFC 7800 |
| `sid`            | Session ID              | OIDC     |

### Validation Logic

| Check            | Valid                               | Invalid                                |
| ---------------- | ----------------------------------- | -------------------------------------- |
| Segment count    | Exactly 3 segments separated by `.` | 0, 1, 2, or 4+ segments                |
| Header decode    | Valid base64url, valid JSON         | Invalid base64 chars or malformed JSON |
| Payload decode   | Valid base64url, valid JSON         | Invalid base64 chars or malformed JSON |
| Token expiration | `exp` absent or `exp > now`         | `exp` present and `exp <= now`         |

### Timestamp Display Format

| Claim | Unix Value   | Local Display                | UTC Display                  |
| ----- | ------------ | ---------------------------- | ---------------------------- |
| `exp` | `1609459200` | Jan 1, 2021, 2:00:00 AM EET  | Jan 1, 2021, 12:00:00 AM UTC |
| `iat` | `1516239022` | Jan 18, 2018, 3:30:22 AM EET | Jan 18, 2018, 1:30:22 AM UTC |

## Functional Requirements Mapping

| Requirement | Implementation                                                     |
| ----------- | ------------------------------------------------------------------ |
| FR-001      | Textarea input with placeholder text                               |
| FR-002      | `decodeJwt()` called on input change with debounce                 |
| FR-003      | Header section with formatted JSON display                         |
| FR-004      | Payload section with formatted JSON display                        |
| FR-005      | Signature section showing base64url string                         |
| FR-006      | `validateJwtStructure()` returns validation status                 |
| FR-007      | "Valid Structure" badge when validation passes                     |
| FR-008      | "Invalid Structure" badge with error message when validation fails |
| FR-009      | "Expired" badge when `exp` claim is in the past                    |
| FR-010      | `formatTimestamp()` returns both local and UTC formatted strings   |
| FR-011      | Copy buttons using `navigator.clipboard.writeText()`               |
| FR-012      | `token.trim()` before processing                                   |
| FR-013      | Placeholder text: "Paste your JWT token here..."                   |
| FR-014      | Register in `tabs.ts` with path `/utility/jwt-converter`           |
| FR-015      | "Try Example" button calls `getSampleToken()` and populates input  |

## Complexity Tracking

> No constitution violations identified. Simple utility following established patterns.

| Violation | Why Needed | Simpler Alternative Rejected Because |
| --------- | ---------- | ------------------------------------ |
| None      | N/A        | N/A                                  |

## Next Steps

Run `/speckit.tasks` to generate the task breakdown for implementation.
