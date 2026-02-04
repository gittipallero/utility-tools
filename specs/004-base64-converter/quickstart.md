# Quickstart: Base64 Converter

**Feature**: 004-base64-converter  
**Date**: 2026-02-04

## Overview

This document provides a quick reference for implementing the Base64 Converter utility.

## Prerequisites

- Node.js 20 LTS
- Existing utility-tools application running (`npm run dev`)
- Familiarity with React 18+ and TypeScript

## Implementation Order

### Phase 1: Service Layer

Create the business logic first (no React dependencies):

```bash
# Create service directory
mkdir -p src/services/base64Converter
```

**Files to create:**

1. `src/services/base64Converter/types.ts` - Copy from `specs/004-base64-converter/contracts/types.ts`
2. `src/services/base64Converter/base64Converter.ts` - Encoding/decoding functions
3. `src/services/base64Converter/index.ts` - Barrel export
4. `src/services/base64Converter/base64Converter.test.ts` - Unit tests

**Key functions to implement:**

```typescript
// base64Converter.ts
export function encodeToBase64(input: string, options?: EncodeOptions): EncodeResult;
export function decodeFromBase64(input: string, options?: DecodeOptions): DecodeResult;
export function encodeFileToBase64(file: File): Promise<FileEncodeResult>;
export function validateBase64(input: string): ValidationResult;
export function toUrlSafe(base64: string): string;
export function fromUrlSafe(urlSafeBase64: string): string;
export function wrapLines(base64: string, lineLength?: number): string;
export function unwrapLines(wrappedBase64: string): string;
export function formatFileSize(bytes: number): string;
```

### Phase 2: UI Components

Create the React components:

```bash
# Create component directory
mkdir -p src/pages/utilities/Base64Converter/components
```

**Files to create:**

1. `src/pages/utilities/Base64Converter/Base64Converter.tsx` - Main component
2. `src/pages/utilities/Base64Converter/Base64Converter.module.css` - Styles
3. `src/pages/utilities/Base64Converter/index.ts` - Barrel export
4. `src/pages/utilities/Base64Converter/components/OptionsPanel.tsx` - Mode/options toggles
5. `src/pages/utilities/Base64Converter/components/OptionsPanel.module.css`
6. `src/pages/utilities/Base64Converter/components/TextInput.tsx` - Input/output areas
7. `src/pages/utilities/Base64Converter/components/TextInput.module.css`
8. `src/pages/utilities/Base64Converter/components/FileUpload.tsx` - Drag-and-drop
9. `src/pages/utilities/Base64Converter/components/FileUpload.module.css`

### Phase 3: Integration

Register the new utility tab:

**Modify `src/config/tabs.ts`:**

```typescript
import { Base64Converter } from '../pages/utilities/Base64Converter';

// Add to tabs array:
{
  id: 'base64-converter',
  label: 'Base64',
  path: '/utility/base64-converter',
  component: Base64Converter,
}
```

## Testing Commands

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run only base64 converter tests
npm run test -- base64Converter
```

## Verification Checklist

- [ ] Service layer tests pass
- [ ] Text encoding works (UTF-8 support verified with emoji/unicode)
- [ ] Text decoding works
- [ ] URL-safe toggle works in both directions
- [ ] Line wrap adds breaks every 76 characters
- [ ] Line breaks are stripped when decoding
- [ ] File upload via picker works
- [ ] Drag and drop works
- [ ] Large file (>10MB) shows warning
- [ ] Copy to clipboard works
- [ ] Mode switching clears input
- [ ] Error messages display for invalid Base64
- [ ] Tab appears in navigation
- [ ] Tab route works (`/utility/base64-converter`)

## Sample Test Data

### Basic Encoding

| Input | Expected Output |
|-------|-----------------|
| `Hello, World!` | `SGVsbG8sIFdvcmxkIQ==` |
| `Test` | `VGVzdA==` |
| (empty) | (empty) |

### Unicode Encoding (UTF-8)

| Input | Expected Output |
|-------|-----------------|
| `こんにちは` | `44GT44KT44Gr44Gh44Gv` |
| `🎉` | `8J+OiQ==` |
| `Ñoño` | `w5Fvw7Fv` |

### URL-Safe Encoding

| Standard | URL-Safe |
|----------|----------|
| `a+b/c==` | `a-b_c` |
| `SGVsbG8+V29ybGQh` | `SGVsbG8-V29ybGQh` |

### Invalid Base64 (for error testing)

| Input | Expected Error |
|-------|----------------|
| `Hello!@#` | "Input contains invalid Base64 characters" |
| `SGVsbG8` (missing padding) | Should still decode (lenient) or show padding error |

## Common Patterns

### Real-time Conversion

```tsx
const [input, setInput] = useState('');
const [mode, setMode] = useState<ConversionMode>('encode');
const [urlSafe, setUrlSafe] = useState(false);
const [lineWrap, setLineWrap] = useState(false);

// Derive output from input (no separate state needed)
const result = useMemo(() => {
  if (!input.trim()) return { success: true, output: '' };
  
  if (mode === 'encode') {
    return encodeToBase64(input, { urlSafe, lineWrap });
  } else {
    return decodeFromBase64(input, { urlSafe });
  }
}, [input, mode, urlSafe, lineWrap]);
```

### Copy to Clipboard

```tsx
const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(result.output);
    setCopyFeedback('Copied!');
    setTimeout(() => setCopyFeedback(null), 2000);
  } catch (err) {
    setCopyFeedback('Failed to copy');
  }
};
```

### Drag and Drop

```tsx
const handleDrop = (e: React.DragEvent) => {
  e.preventDefault();
  const file = e.dataTransfer.files[0];
  if (file) {
    handleFileSelect(file);
  }
};

const handleDragOver = (e: React.DragEvent) => {
  e.preventDefault();
  setIsDragging(true);
};

const handleDragLeave = () => {
  setIsDragging(false);
};
```

## Reference Files

- Spec: `specs/004-base64-converter/spec.md`
- Plan: `specs/004-base64-converter/plan.md`
- Types: `specs/004-base64-converter/contracts/types.ts`
- Data Model: `specs/004-base64-converter/data-model.md`
- Research: `specs/004-base64-converter/research.md`

## Similar Implementations

Reference these existing utilities for patterns:

- `src/services/jwtConverter/` - Service layer pattern
- `src/pages/utilities/JwtConverter/` - Component structure
- `src/services/epochConverter/` - Simpler service example
