# Quickstart: Utility Tabs Application

**Branch**: `001-utility-tabs-app` | **Date**: 2026-02-03

## Prerequisites

- Node.js 20 LTS (check with `node --version`)
- npm or pnpm package manager

## Setup

```bash
# Clone and checkout feature branch
git checkout 001-utility-tabs-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/` (Vite default port).

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run tests with Vitest |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## Key Files

| File | Purpose |
|------|---------|
| `src/App.tsx` | Root component with router setup |
| `src/components/TabBar/TabBar.tsx` | Tab navigation component |
| `src/components/Layout/Layout.tsx` | Page layout with tab bar |
| `src/pages/utilities/Placeholder/Placeholder.tsx` | Placeholder utility component |
| `src/types/index.ts` | Shared TypeScript interfaces |

## Adding a New Utility Tab

1. Create component in `src/pages/utilities/[UtilityName]/`:

```tsx
// src/pages/utilities/MyUtility/MyUtility.tsx
export function MyUtility() {
  return (
    <div>
      <h1>My Utility</h1>
      <p>Description of what this utility does.</p>
    </div>
  );
}
```

2. Register in tab configuration (`src/App.tsx` or dedicated config file):

```tsx
import { MyUtility } from './pages/utilities/MyUtility/MyUtility';

const tabs: TabConfig[] = [
  // ... existing tabs
  {
    id: 'my-utility',
    label: 'My Utility',
    path: '/utility/my-utility',
    component: MyUtility,
  },
];
```

3. The tab will automatically appear in the tab bar and be routable.

## Testing

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test -- --watch

# Run specific test file
npm run test -- TabBar.test.tsx
```

## Architecture Notes

- **Routing**: React Router v6 handles URL-based navigation
- **State**: Active tab derived from URL, utility state is local
- **Styling**: CSS Modules for scoped component styles
- **Extensibility**: Add utilities by creating component + registering in tab config

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5173 in use | Run `npm run dev -- --port 3000` |
| TypeScript errors | Run `npm run lint` to identify issues |
| Styles not applying | Ensure CSS Module import: `import styles from './Component.module.css'` |

