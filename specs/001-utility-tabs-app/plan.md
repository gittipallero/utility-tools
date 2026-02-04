# Implementation Plan: Utility Tabs Application

**Branch**: `001-utility-tabs-app` | **Date**: 2026-02-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-utility-tabs-app/spec.md`

## Summary

Build a tab-based utility web application with horizontal navigation at the top, URL-based routing for each tab, and an extensible architecture for adding utilities.

**Technical Approach**: React 18+ with TypeScript, Vite build tooling, React Router for URL-based tab navigation, and CSS Modules for scoped styling. Client-side only, no backend required.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode enabled)  
**Primary Dependencies**: React 18+, React Router DOM, Vite  
**Storage**: N/A (session state only, React state management)  
**Testing**: Vitest + React Testing Library  
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - latest 2 versions)  
**Project Type**: Single frontend web application  
**Performance Goals**: Tab switch < 1 second perceived response time  
**Constraints**: Responsive layout 320px - 2560px width, WCAG 2.1 AA accessibility  
**Scale/Scope**: Single user client-side app, extensible to many utility tabs

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Design Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Component-First Architecture | ✅ Pass | Tab bar, utility components will be isolated in `src/components/` |
| II. Type Safety | ✅ Pass | TypeScript strict mode, explicit types for all props/state |
| III. State Management Discipline | ✅ Pass | Local state for active tab, React Router for URL state |
| IV. Testing Strategy | ✅ Pass | Vitest for unit tests, RTL for component tests |
| V. Simplicity | ✅ Pass | Single placeholder utility, no premature abstractions |

**Gate Result**: PASS - Proceed to Phase 0

### Post-Design Check (Phase 1 Complete)

| Principle | Status | Verification |
|-----------|--------|--------------|
| I. Component-First Architecture | ✅ Pass | TabBar, Layout in `src/components/`, utilities in `src/pages/utilities/` |
| II. Type Safety | ✅ Pass | Contracts defined in `contracts/types.ts` with explicit interfaces |
| III. State Management Discipline | ✅ Pass | URL state via React Router, no global state needed |
| IV. Testing Strategy | ✅ Pass | Test structure defined, Vitest + RTL selected |
| V. Simplicity | ✅ Pass | Minimal dependencies (React, React Router, Vite), no abstractions |

**Gate Result**: PASS - Ready for task breakdown

## Project Structure

### Documentation (this feature)

```text
specs/001-utility-tabs-app/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (TypeScript interfaces)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── TabBar/
│   │   ├── TabBar.tsx
│   │   ├── TabBar.module.css
│   │   └── TabBar.test.tsx
│   └── Layout/
│       ├── Layout.tsx
│       └── Layout.module.css
├── pages/
│   └── utilities/
│       └── [UtilityName]/
│           ├── [UtilityName].tsx
│           └── [UtilityName].module.css
├── types/
│   └── index.ts
├── App.tsx
├── App.module.css
├── main.tsx
└── index.css

tests/
└── integration/
    └── navigation.test.tsx
```

**Structure Decision**: Single frontend project following React conventions with components in `src/components/`, page-level utility components in `src/pages/utilities/`, and shared types in `src/types/`.

## Complexity Tracking

> No constitution violations identified. Simple architecture with standard React patterns.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
