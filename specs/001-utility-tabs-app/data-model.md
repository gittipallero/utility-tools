# Data Model: Utility Tabs Application

**Branch**: `001-utility-tabs-app` | **Date**: 2026-02-03

## Overview

This application is client-side only with no persistent storage. The data model describes the TypeScript types and interfaces used for tab configuration and routing.

## Entities

### Tab Configuration

Represents a single utility tab in the navigation.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | string | ✓ | Unique identifier, used as URL path segment |
| label | string | ✓ | Display text shown in tab bar |
| path | string | ✓ | URL path for routing (e.g., `/utility/placeholder`) |
| component | React.ComponentType | ✓ | React component to render when tab is active |

**Validation Rules**:
- `id` must be URL-safe (lowercase alphanumeric, hyphens allowed)
- `label` must be non-empty, max 30 characters for UI consistency
- `path` must start with `/utility/`

### Tab Registry

Collection of all available utility tabs.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| tabs | TabConfig[] | ✓ | Array of tab configurations |
| defaultTabId | string | ✓ | ID of tab to show on root URL redirect |

**Validation Rules**:
- `tabs` must contain at least one tab
- `defaultTabId` must reference a valid tab in `tabs` array

## State Model

### URL State (React Router)

- **Active Tab**: Derived from current URL path
- **Browser History**: Managed automatically by React Router

### Component State (React useState)

- **TabBar**: No internal state (active state from URL)
- **Utility Components**: Local state for any interactive features (future utilities)

## Relationships

```text
┌─────────────────┐
│   Tab Registry  │
│  (config array) │
└────────┬────────┘
         │ contains 1..*
         ▼
┌─────────────────┐
│   Tab Config    │
│  (id, label,    │
│   path, component)
└────────┬────────┘
         │ references
         ▼
┌─────────────────┐
│ Utility Component│
│  (React FC)     │
└─────────────────┘
```

## State Transitions

### Tab Navigation

```text
[Any Tab] --click different tab--> [Target Tab]
          --browser back/forward--> [Previous/Next Tab in history]
          --direct URL access--> [Specified Tab]
          --root URL access--> [Default Tab] (redirect)
          --invalid URL--> [404 or Default Tab]
```

### Lifecycle

1. **App Load**: Initialize tab registry, render TabBar + default route
2. **Tab Click**: React Router updates URL, renders corresponding component
3. **Refresh**: URL preserved, component remounts (session state cleared per spec)

