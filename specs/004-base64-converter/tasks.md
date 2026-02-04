# Tasks: Base64 Converter

**Input**: Design documents from `/specs/004-base64-converter/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/types.ts ✅

**Tests**: Unit tests for service layer included (Constitution Principle IV: Testing Strategy).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Create directory structure for Base64 Converter feature

- [x] T001 Create service directory structure at `src/services/base64Converter/`
- [x] T002 [P] Create component directory structure at `src/pages/utilities/Base64Converter/`
- [x] T003 [P] Create sub-components directory at `src/pages/utilities/Base64Converter/components/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types and infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create Base64 type definitions in `src/services/base64Converter/types.ts` (ConversionMode, EncodeOptions, DecodeOptions, EncodeResult, DecodeResult, FileInfo, FileEncodeResult, ValidationResult) - copy from `specs/004-base64-converter/contracts/types.ts`
- [x] T005 [P] Create barrel export in `src/services/base64Converter/index.ts`
- [x] T006 Register Base64 Converter tab in `src/config/tabs.ts` with id 'base64-converter', label 'Base64', path '/utility/base64-converter'

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 & 2 - Encode/Decode Text (Priority: P1) 🎯 MVP

**Goal**: User can encode plain text to Base64 and decode Base64 to plain text with real-time conversion

**Independent Test**: Enter "Hello, World!" in encode mode → see "SGVsbG8sIFdvcmxkIQ=="; paste Base64 in decode mode → see decoded text

### Service Layer Implementation

- [x] T007 [P] [US1] Implement `stringToUtf8Bytes()` function in `src/services/base64Converter/base64Converter.ts` - converts string to Uint8Array using TextEncoder
- [x] T008 [P] [US1] Implement `utf8BytesToString()` function in `src/services/base64Converter/base64Converter.ts` - converts Uint8Array to string using TextDecoder
- [x] T009 [US1] Implement `encodeToBase64()` function in `src/services/base64Converter/base64Converter.ts` - encodes string to Base64 with UTF-8 support, returns EncodeResult
- [x] T010 [US2] Implement `decodeFromBase64()` function in `src/services/base64Converter/base64Converter.ts` - decodes Base64 to string with UTF-8 support, returns DecodeResult
- [x] T011 [P] [US1] Implement `formatFileSize()` helper function in `src/services/base64Converter/base64Converter.ts` - converts bytes to human-readable format (KB, MB)

### Unit Tests

- [x] T012 [US1/US2] Create unit tests in `src/services/base64Converter/base64Converter.test.ts` - test encodeToBase64, decodeFromBase64 with ASCII, Unicode, and edge cases

### UI Components

- [x] T013 [P] [US1] Create OptionsPanel component in `src/pages/utilities/Base64Converter/components/OptionsPanel.tsx` - mode toggle buttons (Encode/Decode)
- [x] T014 [P] [US1] Create OptionsPanel styles in `src/pages/utilities/Base64Converter/components/OptionsPanel.module.css`
- [x] T015 [P] [US1] Create TextInput component in `src/pages/utilities/Base64Converter/components/TextInput.tsx` - textarea with label, placeholder, optional copy button
- [x] T016 [P] [US1] Create TextInput styles in `src/pages/utilities/Base64Converter/components/TextInput.module.css`
- [x] T017 [US1] Create main Base64Converter component in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - manages state (input, mode), calls encode/decode, renders OptionsPanel and two TextInput components (input/output)
- [x] T018 [P] [US1] Create Base64Converter styles in `src/pages/utilities/Base64Converter/Base64Converter.module.css` - layout for options, input, and output areas
- [x] T019 [US1] Add copy-to-clipboard functionality to output TextInput in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - using navigator.clipboard.writeText()
- [x] T020 [US1] Create barrel export in `src/pages/utilities/Base64Converter/index.ts`

**Checkpoint**: User Stories 1 & 2 complete - basic encode/decode with copy functionality is working

---

## Phase 4: User Story 3 - Handle Invalid Base64 Input (Priority: P2)

**Goal**: User sees clear error messages when invalid Base64 is entered in decode mode

**Independent Test**: Enter "Hello!@#" in decode mode → see error "Input contains invalid Base64 characters"

### Implementation

- [x] T021 [US3] Implement `validateBase64()` function in `src/services/base64Converter/base64Converter.ts` - checks for valid Base64 characters, returns ValidationResult with error message
- [x] T022 [US3] Add validation tests to `src/services/base64Converter/base64Converter.test.ts` - test invalid characters, padding errors
- [x] T023 [US3] Update Base64Converter component in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - call validateBase64 in decode mode, display error state
- [x] T024 [US3] Add error display styles in `src/pages/utilities/Base64Converter/Base64Converter.module.css` - error message styling with red color

**Checkpoint**: User Story 3 complete - error handling for invalid Base64 is working

---

## Phase 5: User Story 4 - Switch Between Modes (Priority: P2)

**Goal**: User can easily switch between encode and decode modes with clear visual indication

**Independent Test**: Click Decode → mode switches, input clears, placeholder updates; click Encode → returns to encode mode

### Implementation

- [x] T025 [US4] Update OptionsPanel in `src/pages/utilities/Base64Converter/components/OptionsPanel.tsx` - add active state styling to mode buttons, clear visual indication
- [x] T026 [US4] Update Base64Converter in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - clear input when mode changes, update placeholders dynamically
- [x] T027 [US4] Add mode toggle styles in `src/pages/utilities/Base64Converter/components/OptionsPanel.module.css` - active/inactive button states

**Checkpoint**: User Story 4 complete - mode switching with clear visual feedback

---

## Phase 6: User Story 5 - URL-Safe Base64 Variant (Priority: P2)

**Goal**: User can toggle URL-safe encoding mode that uses - and _ instead of + and /

**Independent Test**: Enable URL-safe, encode text with + or / in output → see - and _ instead

### Implementation

- [x] T028 [P] [US5] Implement `toUrlSafe()` function in `src/services/base64Converter/base64Converter.ts` - replaces +→-, /→_, removes padding
- [x] T029 [P] [US5] Implement `fromUrlSafe()` function in `src/services/base64Converter/base64Converter.ts` - replaces -→+, _→/, restores padding
- [x] T030 [US5] Update `encodeToBase64()` to apply URL-safe conversion when `options.urlSafe` is true
- [x] T031 [US5] Update `decodeFromBase64()` to convert from URL-safe when `options.urlSafe` is true
- [x] T032 [US5] Add URL-safe tests to `src/services/base64Converter/base64Converter.test.ts`
- [x] T033 [US5] Add URL-safe toggle checkbox to OptionsPanel in `src/pages/utilities/Base64Converter/components/OptionsPanel.tsx`
- [x] T034 [US5] Update Base64Converter state to include `urlSafe` boolean in `src/pages/utilities/Base64Converter/Base64Converter.tsx`

**Checkpoint**: User Story 5 complete - URL-safe Base64 encoding/decoding works

---

## Phase 7: User Story 6 - Line Wrapping (Priority: P3)

**Goal**: User can toggle line wrapping to wrap encoded output at 76 characters (MIME format)

**Independent Test**: Enable line-wrap, encode long text → output has line breaks every 76 characters

### Implementation

- [x] T035 [P] [US6] Implement `wrapLines()` function in `src/services/base64Converter/base64Converter.ts` - splits string every 76 chars with newline
- [x] T036 [P] [US6] Implement `unwrapLines()` function in `src/services/base64Converter/base64Converter.ts` - removes all line breaks from input
- [x] T037 [US6] Update `encodeToBase64()` to apply line wrapping when `options.lineWrap` is true
- [x] T038 [US6] Update `decodeFromBase64()` to strip line breaks before decoding
- [x] T039 [US6] Add line-wrap tests to `src/services/base64Converter/base64Converter.test.ts`
- [x] T040 [US6] Add line-wrap toggle checkbox to OptionsPanel in `src/pages/utilities/Base64Converter/components/OptionsPanel.tsx`
- [x] T041 [US6] Update Base64Converter state to include `lineWrap` boolean in `src/pages/utilities/Base64Converter/Base64Converter.tsx`

**Checkpoint**: User Story 6 complete - line wrapping option works

---

## Phase 8: User Story 7 - File Upload (Priority: P3)

**Goal**: User can upload or drag-and-drop files to encode them to Base64

**Independent Test**: Drop an image file → file is encoded, filename and size displayed

### Implementation

- [x] T042 [US7] Implement `encodeFileToBase64()` async function in `src/services/base64Converter/base64Converter.ts` - uses FileReader.readAsArrayBuffer(), returns Promise<FileEncodeResult>
- [x] T043 [US7] Create FileUpload component in `src/pages/utilities/Base64Converter/components/FileUpload.tsx` - file input + drag-and-drop zone with visual feedback
- [x] T044 [P] [US7] Create FileUpload styles in `src/pages/utilities/Base64Converter/components/FileUpload.module.css` - drop zone styling, drag-over state
- [x] T045 [US7] Add FileUpload component to Base64Converter in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - visible only in encode mode
- [x] T046 [US7] Update Base64Converter state to include `fileInfo` in `src/pages/utilities/Base64Converter/Base64Converter.tsx` - display filename and size when file uploaded
- [x] T047 [US7] Add file size warning when file > 10MB in FileUpload component - display warning message but still process
- [x] T048 [US7] Add file info display styles in `src/pages/utilities/Base64Converter/Base64Converter.module.css` - filename, size, warning styling

**Checkpoint**: User Story 7 complete - file upload with drag-and-drop works

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and verification

- [x] T049 Verify all FR requirements met by testing each functional requirement from spec.md
- [x] T050 [P] Verify tab navigation works and Base64 Converter is accessible from main app
- [x] T051 [P] Test Unicode encoding/decoding with emoji and multi-byte characters
- [x] T052 Run quickstart.md verification checklist
- [x] T053 [P] Ensure consistent styling with other utility tabs (EpochConverter, JwtConverter)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - US1/US2 (Phase 3) are the MVP - must complete first
  - US3-US7 (Phases 4-8) can proceed in priority order
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 & 2 (P1)**: Can start after Foundational (Phase 2) - Core encode/decode
- **User Story 3 (P2)**: Depends on US1/US2 `decodeFromBase64()` - Adds validation
- **User Story 4 (P2)**: Depends on US1/US2 UI components - Enhances mode switching
- **User Story 5 (P2)**: Depends on US1/US2 encode/decode - Adds URL-safe variant
- **User Story 6 (P3)**: Depends on US1/US2 encode/decode - Adds line wrapping
- **User Story 7 (P3)**: Depends on US1/US2 components - Adds file upload

### Within Each User Story

- Service functions before UI components
- Unit tests alongside service functions
- Base components before composite components
- Core implementation before styling refinements

### Parallel Opportunities

- T001, T002, T003 can run in parallel (directory creation)
- T004, T005 can run in parallel (types and exports)
- T007, T008, T011 can run in parallel (independent utility functions)
- T013, T014 can run in parallel (OptionsPanel + styles)
- T015, T016 can run in parallel (TextInput + styles)
- T028, T029 can run in parallel (URL-safe functions)
- T035, T036 can run in parallel (line wrap functions)
- T043, T044 can run in parallel (FileUpload + styles)
- T049, T050, T051, T053 can run in parallel (final verification)

---

## Parallel Example: Phase 3 MVP

```bash
# Launch service utility functions together:
Task: T007 "Implement stringToUtf8Bytes() in src/services/base64Converter/base64Converter.ts"
Task: T008 "Implement utf8BytesToString() in src/services/base64Converter/base64Converter.ts"
Task: T011 "Implement formatFileSize() in src/services/base64Converter/base64Converter.ts"

# Launch component + styles pairs together:
Task: T013 "Create OptionsPanel component"
Task: T014 "Create OptionsPanel styles"

Task: T015 "Create TextInput component"
Task: T016 "Create TextInput styles"
```

---

## Implementation Strategy

### MVP First (User Stories 1 & 2 Only)

1. Complete Phase 1: Setup (T001-T003)
2. Complete Phase 2: Foundational (T004-T006)
3. Complete Phase 3: User Stories 1 & 2 (T007-T020)
4. **STOP and VALIDATE**: Test encode/decode independently
5. Deploy/demo if ready - users can encode/decode text!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1/US2 → Test independently → Deploy (MVP: Encode/Decode!)
3. Add US3 → Test independently → Deploy (Enhanced: Error handling!)
4. Add US4 → Test independently → Deploy (Improved: Mode switching!)
5. Add US5 → Test independently → Deploy (Extended: URL-safe!)
6. Add US6 → Test independently → Deploy (Extended: Line wrapping!)
7. Add US7 → Test independently → Deploy (Complete: File upload!)
8. Each story adds value without breaking previous stories

### Suggested Order for Solo Developer

```
T001 → T002 → T003 → T004 → T005 → T006
→ T007 → T008 → T009 → T010 → T011 → T012
→ T013 → T014 → T015 → T016 → T017 → T018 → T019 → T020
→ T021 → T022 → T023 → T024
→ T025 → T026 → T027
→ T028 → T029 → T030 → T031 → T032 → T033 → T034
→ T035 → T036 → T037 → T038 → T039 → T040 → T041
→ T042 → T043 → T044 → T045 → T046 → T047 → T048
→ T049 → T050 → T051 → T052 → T053
```

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story builds on previous but can be demoed independently
- Unit tests included for service layer (Constitution Principle IV)
- Constitution compliance: Business logic in services, presentation in components
- Total: 53 tasks across 9 phases
