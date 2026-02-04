# Tasks: Utility Tabs Application

**Input**: Design documents from `/specs/001-utility-tabs-app/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓

**Tests**: Not explicitly requested in specification - test tasks omitted.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Single frontend project**: `src/` at repository root (per plan.md)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Vite project with React and TypeScript template
- [ ] T002 Configure TypeScript strict mode in tsconfig.json
- [ ] T003 [P] Install dependencies: react-router-dom
- [ ] T004 [P] Configure ESLint with TypeScript and React plugins
- [ ] T005 [P] Configure Prettier for code formatting
- [ ] T006 Create directory structure: src/components/, src/pages/utilities/, src/types/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T007 Create shared types from contracts in src/types/index.ts (TabConfig, TabRegistry, TabBarProps, LayoutProps, UtilityPageProps)
- [ ] T008 Create tab registry configuration in src/config/tabs.ts
- [ ] T009 Setup React Router BrowserRouter in src/main.tsx
- [ ] T010 Create base App component with router outlet in src/App.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Navigate Between Utility Tabs (Priority: P1) 🎯 MVP

**Goal**: Users can switch between different utility tabs via horizontal tab bar at top, with URL-based routing

**Independent Test**: Load application, see tab bar, click tabs to switch views, verify browser back/forward works

### Implementation for User Story 1

- [ ] T011 [P] [US1] Create TabBar component structure in src/components/TabBar/TabBar.tsx
- [ ] T012 [P] [US1] Create TabBar styles in src/components/TabBar/TabBar.module.css
- [ ] T013 [P] [US1] Create Layout component with TabBar and Outlet in src/components/Layout/Layout.tsx
- [ ] T014 [P] [US1] Create Layout styles in src/components/Layout/Layout.module.css
- [ ] T015 [US1] Implement tab navigation using NavLink in src/components/TabBar/TabBar.tsx
- [ ] T016 [US1] Configure routes for each utility tab in src/App.tsx
- [ ] T017 [US1] Implement root URL redirect to default tab in src/App.tsx
- [ ] T018 [US1] Add ARIA attributes for tab accessibility (role="tablist", role="tab") in src/components/TabBar/TabBar.tsx

**Checkpoint**: Tab navigation works - users can switch tabs via clicks and URL, browser history works

---

## Phase 4: User Story 2 - Use Individual Utility Functions (Priority: P1)

**Goal**: Each utility tab displays its own dedicated content independently

**Independent Test**: Navigate to any utility URL directly, verify content displays correctly

### Implementation for User Story 2

- [ ] T019 [US2] Verify each utility tab renders independently at its URL path

**Checkpoint**: Utility tabs work independently - can be accessed directly via URL

---

## Phase 5: User Story 3 - Visual Indication of Active Tab (Priority: P2)

**Goal**: Users can clearly identify which tab is currently active through visual styling

**Independent Test**: Click different tabs, verify active tab has distinct visual appearance (color, border, background)

### Implementation for User Story 3

- [ ] T020 [US3] Add active state styles using NavLink isActive prop in src/components/TabBar/TabBar.module.css
- [ ] T021 [US3] Implement active class application in TabBar NavLink in src/components/TabBar/TabBar.tsx
- [ ] T022 [US3] Add aria-selected attribute for accessibility in src/components/TabBar/TabBar.tsx
- [ ] T023 [US3] Ensure sufficient color contrast for active/inactive states (WCAG AA)

**Checkpoint**: Active tab is visually distinct - 95% of users can identify at first glance

---

## Phase 6: User Story 4 - Responsive Layout Across Devices (Priority: P3)

**Goal**: Application works on screens from 320px to 2560px width

**Independent Test**: Resize browser window, verify tabs remain accessible at all breakpoints

### Implementation for User Story 4

- [ ] T024 [P] [US4] Add responsive styles to TabBar (horizontal scroll on small screens) in src/components/TabBar/TabBar.module.css
- [ ] T025 [P] [US4] Add responsive styles to Layout (flexible content area) in src/components/Layout/Layout.module.css
- [ ] T026 [US4] Add mobile touch-friendly tap targets (min 44px) in src/components/TabBar/TabBar.module.css
- [ ] T027 [US4] Test horizontal scroll behavior on narrow viewports

**Checkpoint**: Application renders correctly 320px-2560px, tabs accessible within 2 interactions

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T028 Add global CSS reset and base styles in src/index.css
- [ ] T029 [P] Add keyboard navigation support (arrow keys between tabs) in src/components/TabBar/TabBar.tsx
- [ ] T030 [P] Handle 404/invalid utility URLs (redirect to default) in src/App.tsx
- [ ] T031 Run quickstart.md validation - verify all setup commands work
- [ ] T032 Final manual testing of all acceptance scenarios from spec.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 and US2 are both P1 and can proceed in parallel after Foundational
  - US3 (P2) depends on US1 TabBar existing
  - US4 (P3) can proceed after US1-US3 but adds value to all
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational - Creates core tab navigation
- **User Story 2 (P1)**: Can start after Foundational - Creates placeholder utility (can parallel with US1)
- **User Story 3 (P2)**: Requires US1 TabBar to exist - Adds visual active state
- **User Story 4 (P3)**: Can start after US1-US3 - Enhances all components with responsive styles

### Within Each User Story

- Parallel tasks [P] can run simultaneously (different files)
- Component structure before behavior
- Styles can parallel with component structure
- Integration/wiring after components exist

### Parallel Opportunities

```text
Phase 1 parallel: T003, T004, T005 (different config files)
Phase 2 parallel: None (sequential dependency on types)
Phase 3 parallel: T011+T012, T013+T014 (different components)
Phase 4 parallel: None (single verification task)
Phase 5 parallel: T020+T021 (CSS and component updates)
Phase 6 parallel: T024+T025 (different CSS files)
Phase 7 parallel: T029+T030 (different features)
```

---

## Parallel Example: User Story 1

```text
# Launch component structure in parallel:
Task T011: "Create TabBar component structure in src/components/TabBar/TabBar.tsx"
Task T012: "Create TabBar styles in src/components/TabBar/TabBar.module.css"
Task T013: "Create Layout component in src/components/Layout/Layout.tsx"
Task T014: "Create Layout styles in src/components/Layout/Layout.module.css"

# Then sequential wiring:
Task T015: "Implement tab navigation using NavLink" (needs T011)
Task T016: "Configure routes" (needs T013)
Task T017: "Implement root URL redirect" (needs T016)
Task T018: "Add ARIA attributes" (needs T015)
```

---

## Implementation Strategy

### MVP First (User Story 1 + 2 Only)

1. Complete Phase 1: Setup (T001-T006)
2. Complete Phase 2: Foundational (T007-T010)
3. Complete Phase 3: User Story 1 (T011-T018)
4. Complete Phase 4: User Story 2 (T019)
5. **STOP and VALIDATE**: Tab navigation working with utility tabs
6. Deploy/demo if ready - this is a functional MVP!

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add US1 + US2 → Tab architecture validated → Deploy MVP
3. Add US3 → Visual polish → Deploy
4. Add US4 → Mobile support → Deploy
5. Polish → Production ready

### Single Developer Order

```text
T001 → T002 → T003-T006 (parallel)
→ T007 → T008 → T009 → T010
→ T011-T014 (parallel) → T015 → T016 → T017 → T018
→ T019
→ T020-T021 (parallel) → T022 → T023
→ T024-T025 (parallel) → T026 → T027
→ T028 → T029-T030 (parallel) → T031 → T032
```

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Tests not included (not explicitly requested in spec)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- MVP = Phase 1-4 complete (tab navigation + utility tabs)

