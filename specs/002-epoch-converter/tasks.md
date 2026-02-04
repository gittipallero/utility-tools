# Tasks: Epoch Time Converter

**Input**: Design documents from `/specs/002-epoch-converter/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, quickstart.md ✅

**Tests**: Unit tests for service layer included per constitution principle IV ("Utility functions MUST have unit tests").

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, existing structure from utility-tabs-app
- Service layer: `src/services/epochConverter/`
- UI component: `src/pages/utilities/EpochConverter/`

---

## Phase 1: Setup (Project Structure)

**Purpose**: Create directory structure and initial files

- [x] T001 Create service directory at `src/services/epochConverter/`
- [x] T002 Create component directory at `src/pages/utilities/EpochConverter/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Type definitions and service infrastructure that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Create type definitions in `src/services/epochConverter/types.ts` (EpochFormat, TimezoneContext, EpochToDateResult, DateToEpochResult, FormattedDateOutput, ValidationResult)
- [x] T004 Re-export epoch converter types from `src/types/index.ts`
- [x] T005 [P] Create service file skeleton with function stubs in `src/services/epochConverter/epochConverter.ts`
- [x] T006 [P] Create component file skeleton in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T007 [P] Create CSS module in `src/pages/utilities/EpochConverter/EpochConverter.module.css`
- [x] T008 Register EpochConverter tab in `src/config/tabs.ts`

**Checkpoint**: Foundation ready - component renders empty, tab navigation works

---

## Phase 3: User Story 1 - Convert Epoch to Human-Readable Time (Priority: P1) 🎯 MVP

**Goal**: User can enter an epoch timestamp and see the converted UTC and local time displayed in both ISO 8601 and locale-friendly formats.

**Independent Test**: Enter `1609459200` → See `2021-01-01T00:00:00.000Z` (UTC ISO) and locale format, plus local time equivalent with timezone.

### Unit Tests for User Story 1

- [x] T009 [P] [US1] Write unit tests for `epochToDate()` function in `src/services/epochConverter/epochConverter.test.ts`
- [x] T010 [P] [US1] Write unit tests for `formatDateForDisplay()` function in `src/services/epochConverter/epochConverter.test.ts`
- [x] T011 [P] [US1] Write unit tests for `getUserTimezone()` function in `src/services/epochConverter/epochConverter.test.ts`

### Implementation for User Story 1

- [x] T012 [US1] Implement `epochToDate()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T013 [US1] Implement `formatDateForDisplay()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T014 [US1] Implement `getUserTimezone()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T015 [US1] Add epoch input field UI in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T016 [US1] Add UTC output display section (ISO + locale) in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T017 [US1] Add Local Time output display section (ISO + locale + timezone) in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T018 [US1] Wire onChange handler for real-time conversion in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T019 [US1] Style epoch-to-date section in `src/pages/utilities/EpochConverter/EpochConverter.module.css`

**Checkpoint**: MVP complete - User can convert epoch to human-readable time with real-time updates

---

## Phase 4: User Story 2 - Format Auto-Detection (Priority: P2)

**Goal**: System automatically detects if input is seconds (≤10 digits) or milliseconds (13 digits), and prompts for ambiguous values (11-12 digits).

**Independent Test**: Enter `1609459200` (10 digits) → detected as seconds. Enter `1609459200000` (13 digits) → detected as milliseconds. Enter `16094592000` (11 digits) → prompt for format selection.

### Unit Tests for User Story 2

- [x] T020 [P] [US2] Write unit tests for `detectEpochFormat()` function in `src/services/epochConverter/epochConverter.test.ts`

### Implementation for User Story 2

- [x] T021 [US2] Implement `detectEpochFormat()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T022 [US2] Add format detection indicator UI in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T023 [US2] Add radio button format selector for ambiguous values in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T024 [US2] Integrate format detection with conversion flow in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T025 [US2] Style format selector in `src/pages/utilities/EpochConverter/EpochConverter.module.css`

**Checkpoint**: Auto-detection working - seconds/milliseconds detected automatically, ambiguous values prompt user

---

## Phase 5: User Story 4 - Convert Human-Readable Date to Epoch (Priority: P2)

**Goal**: User can enter a date/time and see the corresponding epoch timestamp in both seconds and milliseconds.

**Independent Test**: Enter `2021-01-01T00:00` with UTC selected → See `1609459200` (seconds) and `1609459200000` (milliseconds).

### Unit Tests for User Story 4

- [x] T026 [P] [US4] Write unit tests for `dateToEpoch()` function in `src/services/epochConverter/epochConverter.test.ts`

### Implementation for User Story 4

- [x] T027 [US4] Implement `dateToEpoch()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T028 [US4] Add datetime-local input field in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T029 [US4] Add UTC/Local timezone radio selector in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T030 [US4] Add epoch output display (seconds + milliseconds) in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T031 [US4] Wire onChange handler for real-time reverse conversion in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T032 [US4] Style date-to-epoch section in `src/pages/utilities/EpochConverter/EpochConverter.module.css`

**Checkpoint**: Bi-directional conversion complete - both epoch→date and date→epoch work

---

## Phase 6: User Story 3 - Input Validation and Error Handling (Priority: P3)

**Goal**: System validates input and displays clear error messages for invalid input.

**Independent Test**: Enter `abc` → See error "Please enter a valid number". Enter empty → See prompt. Enter negative → See pre-1970 date.

### Unit Tests for User Story 3

- [x] T033 [P] [US3] Write unit tests for `validateEpochInput()` function in `src/services/epochConverter/epochConverter.test.ts`

### Implementation for User Story 3

- [x] T034 [US3] Implement `validateEpochInput()` function in `src/services/epochConverter/epochConverter.ts`
- [x] T035 [US3] Add error display UI component in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T036 [US3] Integrate validation with epoch input onChange in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T037 [US3] Add validation for datetime-local input in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T038 [US3] Handle edge cases: epoch 0, negative values, large values in `src/services/epochConverter/epochConverter.ts`
- [x] T039 [US3] Style error messages in `src/pages/utilities/EpochConverter/EpochConverter.module.css`

**Checkpoint**: All validation working - clear error messages for all invalid inputs

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements and quality checks

- [x] T040 [P] Ensure responsive layout for mobile (320px - 2560px) in `src/pages/utilities/EpochConverter/EpochConverter.module.css`
- [x] T041 [P] Add appropriate ARIA labels for accessibility in `src/pages/utilities/EpochConverter/EpochConverter.tsx`
- [x] T042 Run all service tests and verify pass in `src/services/epochConverter/epochConverter.test.ts` (39 tests passing)
- [ ] T043 Manual validation: Run quickstart.md test scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 (P1) should complete first as MVP
  - US2 (P2) and US4 (P2) can proceed after US1 or in parallel
  - US3 (P3) can proceed after core conversion logic exists
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after US1 - Enhances epoch input with auto-detection
- **User Story 4 (P2)**: Can start after US1 - Adds reverse conversion, independent section
- **User Story 3 (P3)**: Can start after US1 - Adds validation layer to existing conversion

### Within Each User Story

- Unit tests FIRST (TDD approach per constitution)
- Service functions before UI integration
- Core implementation before styling
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks can run sequentially (directory creation)
- Foundational T005, T006, T007 can run in parallel (different files)
- All unit test tasks within a story marked [P] can run in parallel
- US2 and US4 can run in parallel after US1 (different functionality)
- Polish tasks T040 and T041 can run in parallel (different concerns)

---

## Parallel Example: Foundational Phase

```bash
# After T003, T004 complete (types needed first):
Task T005: "Create service file skeleton in src/services/epochConverter/epochConverter.ts"
Task T006: "Create component file skeleton in src/pages/utilities/EpochConverter/EpochConverter.tsx"
Task T007: "Create CSS module in src/pages/utilities/EpochConverter/EpochConverter.module.css"
```

## Parallel Example: User Story 1 Tests

```bash
# All tests can be written in parallel:
Task T009: "Write unit tests for epochToDate() function"
Task T010: "Write unit tests for formatDateForDisplay() function"
Task T011: "Write unit tests for getUserTimezone() function"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T002)
2. Complete Phase 2: Foundational (T003-T008)
3. Complete Phase 3: User Story 1 (T009-T019)
4. **STOP and VALIDATE**: Test epoch→date conversion independently
5. Deploy/demo if ready - basic converter is functional

### Incremental Delivery

1. Setup + Foundational → Tab registered, component renders
2. Add User Story 1 → MVP: epoch to date conversion works
3. Add User Story 2 → Enhanced: auto-detection of format
4. Add User Story 4 → Complete: bi-directional conversion
5. Add User Story 3 → Polished: validation and error handling
6. Polish phase → Production ready

### Suggested MVP Scope

**User Story 1 only** (T001-T019 = 19 tasks)

Delivers:

- Epoch input field
- Real-time conversion
- UTC + Local time display
- ISO 8601 + locale formats
- Timezone indicator

This is a fully functional epoch converter that addresses the primary use case.

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Service layer tests are included per constitution principle IV
- All conversion logic in service layer, UI is presentation only
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
