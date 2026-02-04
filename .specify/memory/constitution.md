<!--
=== SYNC IMPACT REPORT ===
Version change: N/A → 1.0.0 (Initial ratification)
Modified principles: N/A (Initial creation)
Added sections:
  - Core Principles (5 principles)
  - Technology Stack
  - Development Workflow
  - Governance
Removed sections: N/A
Templates requiring updates:
  - .specify/templates/plan-template.md ✅ (compatible - no changes needed)
  - .specify/templates/spec-template.md ✅ (compatible - no changes needed)
  - .specify/templates/tasks-template.md ✅ (compatible - no changes needed)
Follow-up TODOs: None
========================
-->

# Util Tool Constitution

## Core Principles

### I. Component-First Architecture

All UI features MUST be built as isolated, reusable React components.

- Components MUST be self-contained with clear props interfaces
- Shared components MUST reside in `src/components/`
- Page-level components MUST reside in `src/pages/`
- Components MUST NOT contain business logic; delegate to hooks or services
- Each component MUST have a single responsibility

**Rationale**: Composable components enable consistent UI, easier testing, and maintainable code.

### II. Type Safety

TypeScript strict mode MUST be enabled; implicit `any` is forbidden.

- All function parameters and return types MUST be explicitly typed
- Shared types MUST reside in `src/types/`
- API responses MUST be typed; use generated types where possible
- Props interfaces MUST be defined inline or exported from the component file
- Avoid type assertions (`as`) unless absolutely necessary with documented justification

**Rationale**: Strong typing catches errors at compile time and serves as living documentation.

### III. State Management Discipline

Application state MUST follow a clear hierarchy and location strategy.

- Local UI state: `useState` within components
- Shared/cross-component state: React Context or lightweight state library
- Server state: Dedicated data-fetching solution (React Query, SWR, or similar)
- Global app state MUST be minimal; prefer derived state where possible
- State MUST NOT be duplicated across multiple sources of truth

**Rationale**: Predictable state flow reduces bugs and simplifies debugging.

### IV. Testing Strategy

Critical paths MUST have test coverage; non-critical paths SHOULD be tested.

- Utility functions MUST have unit tests
- Complex hooks MUST have unit tests
- Integration tests SHOULD cover key user flows
- Tests reside in `__tests__/` directories adjacent to source files or in `tests/`
- Test files MUST follow naming convention: `*.test.ts` or `*.test.tsx`

**Rationale**: Tests protect against regressions and document expected behavior.

### V. Simplicity

Start with the simplest solution that works; add complexity only when proven necessary.

- No premature abstractions; extract patterns after third occurrence
- Avoid over-engineering: a basic utility app does not need enterprise patterns
- Dependencies MUST be justified; prefer built-in solutions when adequate
- Remove dead code immediately; do not comment out for "later"
- YAGNI: do not build features "just in case"

**Rationale**: Simple code is easier to understand, maintain, and extend.

## Technology Stack

This section defines the mandatory technology choices for this project.

| Layer | Technology | Notes |
|-------|------------|-------|
| Language | TypeScript 5.x | Strict mode enabled |
| Framework | React 18+ | Functional components only |
| Build Tool | Vite | Fast development, optimized production builds |
| Styling | CSS Modules or Tailwind CSS | Scoped styles, utility-first option |
| Package Manager | npm or pnpm | Lockfile MUST be committed |
| Linting | ESLint | With TypeScript and React plugins |
| Formatting | Prettier | Enforced via pre-commit hooks |
| Node Version | 20 LTS | Specified in `.nvmrc` |

**Constraints**:
- No class components; use functional components with hooks exclusively
- No `any` types in production code
- All dependencies MUST be pinned to specific versions

## Development Workflow

This section defines how development work proceeds.

### Branch Strategy

- Main branch: `main` (always deployable)
- Feature branches: `feature/[description]` or `[issue-number]-[description]`
- All changes via pull request; direct commits to `main` forbidden

### Code Review Requirements

- At least one approval required before merge
- All CI checks MUST pass
- Reviewer SHOULD verify principle compliance (Type Safety, Component-First, Simplicity)

### Quality Gates

Before merge, the following MUST pass:

1. TypeScript compilation with zero errors
2. ESLint with zero errors (warnings acceptable with justification)
3. All existing tests pass
4. New code SHOULD include tests for non-trivial logic

### Commit Messages

Follow conventional commits format:
- `feat:` for new features
- `fix:` for bug fixes
- `refactor:` for code changes that neither fix bugs nor add features
- `docs:` for documentation changes
- `test:` for test additions or modifications
- `chore:` for tooling, dependencies, configuration

## Governance

This constitution is the authoritative source for project standards.

### Amendment Procedure

1. Propose change via pull request to this file
2. Document rationale for change
3. Obtain team consensus
4. Update version following semantic versioning:
   - MAJOR: Principle removal or backward-incompatible redefinition
   - MINOR: New principle or significant expansion
   - PATCH: Clarifications, wording improvements

### Compliance

- All pull requests SHOULD be checked against these principles
- Violations MUST be justified and documented in PR description
- Complexity beyond principles MUST be tracked in implementation plans

### Reference

For runtime development guidance, refer to project README.md and inline documentation.

**Version**: 1.0.0 | **Ratified**: 2026-02-03 | **Last Amended**: 2026-02-03
