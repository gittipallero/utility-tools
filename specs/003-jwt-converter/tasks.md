# Tasks: JWT Converter

**Input**: Design documents from `/specs/003-jwt-converter/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/types.ts ✅

**Tests**: Not explicitly requested in specification - test tasks omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Create directory structure for JWT Converter feature

- [x] T001 Create service directory structure at `src/services/jwtConverter/`
- [x] T002 [P] Create component directory structure at `src/pages/utilities/JwtConverter/`
- [x] T003 [P] Create sub-components directory at `src/pages/utilities/JwtConverter/components/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types and infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create JWT type definitions in `src/services/jwtConverter/types.ts` (JwtHeader, JwtPayload, JwtDecodeResult, JwtValidationError, TimestampDisplay, ClaimDefinition, EnrichedClaim)
- [x] T005 [P] Create IANA claims registry with all registered claims in `src/services/jwtConverter/claimsRegistry.ts`
- [x] T006 [P] Re-export JWT types from `src/types/index.ts`
- [x] T007 Register JWT Converter tab in `src/config/tabs.ts` with id 'jwt-converter', path '/utility/jwt-converter'

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Decode JWT Token (Priority: P1) 🎯 MVP

**Goal**: User can paste a JWT token and see decoded header, payload (with IANA labels), and signature with formatted timestamps

**Independent Test**: Paste any valid JWT token → Header/Payload JSON displayed with human-readable claim labels, timestamps show local + UTC formats

### Implementation for User Story 1

- [x] T008 [P] [US1] Implement `decodeBase64Url()` function in `src/services/jwtConverter/jwtDecoder.ts` - converts base64url to string with proper padding
- [x] T009 [P] [US1] Implement `parseJsonSafely()` function in `src/services/jwtConverter/jwtDecoder.ts` - returns parsed object or null
- [x] T010 [US1] Implement `decodeJwt()` function in `src/services/jwtConverter/jwtDecoder.ts` - splits token, decodes segments, returns JwtDecodeResult
- [x] T011 [US1] Implement `formatTimestamp()` function in `src/services/jwtConverter/jwtDecoder.ts` - returns TimestampDisplay with unix, localFormatted, utcFormatted using Intl.DateTimeFormat
- [x] T012 [US1] Implement `getClaimLabel()` function in `src/services/jwtConverter/claimsRegistry.ts` - looks up human-readable label from IANA_CLAIMS
- [x] T013 [US1] Implement `enrichClaims()` function in `src/services/jwtConverter/jwtDecoder.ts` - converts payload to array of EnrichedClaim with labels and formatted timestamps
- [x] T014 [P] [US1] Create ClaimRow component in `src/pages/utilities/JwtConverter/components/ClaimRow.tsx` - displays single claim with key, label, value, and timestamp formatting if applicable
- [x] T015 [P] [US1] Create ClaimRow styles in `src/pages/utilities/JwtConverter/components/ClaimRow.module.css`
- [x] T016 [US1] Create DecodedSection component in `src/pages/utilities/JwtConverter/components/DecodedSection.tsx` - displays section title, formatted JSON, and list of ClaimRow components for payload
- [x] T017 [P] [US1] Create DecodedSection styles in `src/pages/utilities/JwtConverter/components/DecodedSection.module.css`
- [x] T018 [US1] Create TokenInput component in `src/pages/utilities/JwtConverter/components/TokenInput.tsx` - textarea with placeholder "Paste your JWT token here..."
- [x] T019 [P] [US1] Create TokenInput styles in `src/pages/utilities/JwtConverter/components/TokenInput.module.css`
- [x] T020 [US1] Create main JwtConverter component in `src/pages/utilities/JwtConverter/JwtConverter.tsx` - manages tokenInput state, calls decodeJwt/enrichClaims, renders TokenInput and three DecodedSection components (header, payload, signature)
- [x] T021 [US1] Create JwtConverter styles in `src/pages/utilities/JwtConverter/JwtConverter.module.css` - layout for input area and decoded sections with scrollable areas for long content

**Checkpoint**: User Story 1 complete - JWT decoding with IANA labels and timestamp formatting is fully functional

---

## Phase 4: User Story 2 - Validate Token Structure (Priority: P2)

**Goal**: User sees clear validity indicator showing if token is valid/invalid/expired with error details

**Independent Test**: Paste valid token → "Valid Structure" badge; paste malformed token → "Invalid Structure" with error; paste expired token → "Expired" badge

### Implementation for User Story 2

- [x] T022 [US2] Implement `validateJwtStructure()` function in `src/services/jwtConverter/jwtDecoder.ts` - checks segment count, base64 validity, JSON validity, returns JwtValidationResult
- [x] T023 [US2] Implement `isTokenExpired()` function in `src/services/jwtConverter/jwtDecoder.ts` - checks exp claim against current time
- [x] T024 [US2] Add ValidationStatus section to JwtConverter component in `src/pages/utilities/JwtConverter/JwtConverter.tsx` - displays "Valid Structure", "Invalid Structure" with error, or "Expired" badges
- [x] T025 [US2] Add validation status styles in `src/pages/utilities/JwtConverter/JwtConverter.module.css` - badge styles for valid (green), invalid (red), expired (amber)
- [x] T026 [US2] Update JwtConverter to show error details when token is malformed in `src/pages/utilities/JwtConverter/JwtConverter.tsx` - display specific error message from JwtValidationError

**Checkpoint**: User Stories 1 AND 2 complete - decoding and validation both work independently

---

## Phase 5: User Story 3 - Copy Decoded Components (Priority: P3)

**Goal**: User can copy header/payload JSON with one click and use "Try Example" button to load sample token

**Independent Test**: Click copy on header → JSON copied to clipboard; click "Try Example" → sample token loads and decodes

### Implementation for User Story 3

- [x] T027 [US3] Implement `getSampleToken()` function in `src/services/jwtConverter/jwtDecoder.ts` - returns pre-defined JWT with common claims (sub, name, email, iat, exp, iss, aud)
- [x] T028 [US3] Add copy-to-clipboard functionality to DecodedSection in `src/pages/utilities/JwtConverter/components/DecodedSection.tsx` - copy button using navigator.clipboard.writeText()
- [x] T029 [US3] Add copyFeedback state and visual feedback to JwtConverter in `src/pages/utilities/JwtConverter/JwtConverter.tsx` - show "Copied!" message for 2 seconds after copy
- [x] T030 [US3] Add "Try Example" button to TokenInput component in `src/pages/utilities/JwtConverter/components/TokenInput.tsx` - calls getSampleToken() and updates input
- [x] T031 [US3] Add copy button and "Try Example" button styles in `src/pages/utilities/JwtConverter/JwtConverter.module.css`

**Checkpoint**: All user stories complete - full JWT converter functionality ready

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and verification

- [x] T032 Verify all FR requirements met by testing each functional requirement from spec.md
- [x] T033 [P] Add index.ts barrel export in `src/pages/utilities/JwtConverter/index.ts`
- [x] T034 [P] Add index.ts barrel export in `src/services/jwtConverter/index.ts`
- [x] T035 Verify tab navigation works and JWT Converter is accessible from main app

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User Story 1 must complete before US2/US3 (they build on decoding)
- **Polish (Final Phase)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - Core decoding functionality
- **User Story 2 (P2)**: Depends on US1 `decodeJwt()` being available - Adds validation layer
- **User Story 3 (P3)**: Depends on US1 components being available - Adds copy and sample features

### Within Each User Story

- Service functions before UI components
- Base components before composite components
- Core implementation before styling refinements

### Parallel Opportunities

- T001, T002, T003 can run in parallel (directory creation)
- T004, T005, T006, T007 - T005 and T006 can run in parallel
- T008, T009 can run in parallel (independent utility functions)
- T014, T015 can run in parallel (component + styles)
- T016, T017 can run in parallel after T014/T015
- T018, T019 can run in parallel (component + styles)
- T032, T033, T034 can run in parallel (final cleanup)

---

## Parallel Example: User Story 1

```bash
# Launch service utility functions together:
Task: T008 "Implement decodeBase64Url() in src/services/jwtConverter/jwtDecoder.ts"
Task: T009 "Implement parseJsonSafely() in src/services/jwtConverter/jwtDecoder.ts"

# Launch component + styles pairs together:
Task: T014 "Create ClaimRow component"
Task: T015 "Create ClaimRow styles"

Task: T018 "Create TokenInput component"
Task: T019 "Create TokenInput styles"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 2: Foundational (T004-T007)
3. Complete Phase 3: User Story 1 (T008-T021)
4. **STOP and VALIDATE**: Test JWT decoding independently
5. Deploy/demo if ready - users can decode tokens!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy (MVP: Decode tokens!)
3. Add User Story 2 → Test independently → Deploy (Enhanced: Validation!)
4. Add User Story 3 → Test independently → Deploy (Complete: Copy + Example!)
5. Each story adds value without breaking previous stories

### Suggested Order for Solo Developer

```
T001 → T002 → T003 → T004 → T005 → T006 → T007
→ T008 → T009 → T010 → T011 → T012 → T013
→ T014 → T015 → T016 → T017 → T018 → T019 → T020 → T021
→ T022 → T023 → T024 → T025 → T026
→ T027 → T028 → T029 → T030 → T031
→ T032 → T033 → T034 → T035
```

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story builds on previous but can be demoed independently
- No test tasks included (not explicitly requested in spec)
- Constitution compliance: Business logic in services, presentation in components
- Total: 35 tasks across 6 phases
