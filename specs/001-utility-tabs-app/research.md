# Research: Utility Tabs Application

**Branch**: `001-utility-tabs-app` | **Date**: 2026-02-03

## Research Tasks Completed

### 1. React Router v6 Tab Navigation Pattern

**Decision**: Use React Router v6 with `<NavLink>` for tab navigation

**Rationale**:
- Native support for active link styling via `isActive` prop
- URL-based navigation enables bookmarking/sharing (FR-010)
- Browser back/forward works automatically
- `<Outlet>` pattern for nested route rendering

**Alternatives Considered**:
- Custom state-based tabs: Rejected - no URL support, requires manual history management
- Hash routing: Rejected - less clean URLs, SEO limitations (though not critical for utility app)
- Reach Router: Rejected - merged into React Router v6

### 2. Tab Accessibility Best Practices (WCAG 2.1 AA)

**Decision**: Implement tabs following WAI-ARIA Authoring Practices

**Rationale**:
- `role="tablist"` on container, `role="tab"` on each tab
- `aria-selected` for active state
- Keyboard navigation: Arrow keys between tabs, Enter/Space to activate
- Focus management on tab switch

**Alternatives Considered**:
- No ARIA attributes: Rejected - fails accessibility requirements
- Full ARIA tab pattern: Considered but React Router handles focus/activation, so hybrid approach

### 3. CSS Modules vs Tailwind CSS for Styling

**Decision**: CSS Modules

**Rationale**:
- Scoped styles by default (component isolation per Constitution I)
- No additional build configuration beyond Vite defaults
- Simpler learning curve for tab/layout styling
- Easier to maintain consistent custom design

**Alternatives Considered**:
- Tailwind CSS: Valid choice, but adds configuration complexity for simple app
- Styled-components: Rejected - runtime overhead, additional dependency
- Plain CSS: Rejected - global scope conflicts with component isolation

### 4. State Management for Tab Data Persistence

**Decision**: React useState + React Router for URL state

**Rationale**:
- Active tab state managed by URL (React Router)
- Utility-specific state: local useState within each utility component
- Session persistence during navigation handled automatically (components stay mounted or use key-based remounting)
- No global state library needed for MVP (Constitution V - Simplicity)

**Alternatives Considered**:
- Redux/Zustand: Rejected - overkill for single placeholder utility
- React Context: Not needed yet; can add if shared state emerges
- localStorage: Deferred - spec states session-only persistence

### 5. Responsive Tab Bar Pattern

**Decision**: Horizontal scrollable tabs on small screens

**Rationale**:
- Maintains horizontal layout consistency across breakpoints
- CSS `overflow-x: auto` with scroll snap for smooth experience
- No JavaScript required for basic responsive behavior
- Meets SC-006 (≤2 interactions to access any tab)

**Alternatives Considered**:
- Hamburger menu with dropdown: More interactions required, defeats purpose
- Bottom tabs on mobile: Inconsistent with desktop pattern
- Collapsible accordion: Different interaction model, confusing UX

### 6. Testing Strategy

**Decision**: Vitest + React Testing Library

**Rationale**:
- Vitest: Native Vite integration, fast execution, Jest-compatible API
- React Testing Library: User-centric testing, accessibility queries
- Aligns with Constitution IV testing requirements

**Alternatives Considered**:
- Jest: Requires additional configuration with Vite
- Cypress: Overkill for unit/integration tests; consider for E2E later

## Unresolved Items

None - all technical decisions made.

## Dependencies Summary

| Dependency | Version | Purpose |
|------------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | React DOM renderer |
| react-router-dom | ^6.x | URL-based routing |
| typescript | ^5.x | Type safety |
| vite | ^5.x | Build tooling |
| vitest | ^1.x | Testing framework |
| @testing-library/react | ^14.x | Component testing |

