# Quickstart: JWT Converter

**Feature**: 003-jwt-converter  
**Date**: 2026-02-03

## Overview

This guide provides a quick reference for implementing the JWT Converter utility.

## Prerequisites

- Existing utility tabs app from `001-utility-tabs-app`
- Node.js 20 LTS
- TypeScript 5.x with strict mode

## Quick Implementation Steps

### 1. Create Service Layer

```bash
mkdir -p src/services/jwtConverter
```

Create these files:
- `src/services/jwtConverter/types.ts` - Type definitions
- `src/services/jwtConverter/claimsRegistry.ts` - IANA claims lookup
- `src/services/jwtConverter/jwtDecoder.ts` - Decoding functions
- `src/services/jwtConverter/jwtDecoder.test.ts` - Unit tests

### 2. Create UI Component

```bash
mkdir -p src/pages/utilities/JwtConverter
```

Create these files:
- `src/pages/utilities/JwtConverter/JwtConverter.tsx` - Main component
- `src/pages/utilities/JwtConverter/JwtConverter.module.css` - Styles
- `src/pages/utilities/JwtConverter/JwtConverter.test.tsx` - Component tests

### 3. Register Tab

Update `src/config/tabs.ts`:

```typescript
import { JwtConverter } from '../pages/utilities/JwtConverter/JwtConverter'

export const tabRegistry: TabRegistry = {
  tabs: [
    // ... existing tabs
    {
      id: 'jwt-converter',
      label: 'JWT Converter',
      path: '/utility/jwt-converter',
      component: JwtConverter,
    },
  ],
  defaultTabId: 'placeholder', // or change to 'jwt-converter'
}
```

### 4. Re-export Types

Update `src/types/index.ts` to re-export JWT types:

```typescript
export type {
  JwtHeader,
  JwtPayload,
  JwtDecodeResult,
  JwtValidationError,
  TimestampDisplay,
  EnrichedClaim,
} from '../services/jwtConverter/types'
```

## Key Functions

### Base64URL Decoding

```typescript
function decodeBase64Url(input: string): string {
  // Convert base64url to base64
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/')
  
  // Add padding
  const padding = base64.length % 4
  if (padding) {
    base64 += '='.repeat(4 - padding)
  }
  
  // Decode
  const binaryString = atob(base64)
  const bytes = Uint8Array.from(binaryString, c => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}
```

### JWT Decoding

```typescript
function decodeJwt(token: string): JwtDecodeResult {
  const trimmed = token.trim()
  const segments = trimmed.split('.')
  
  if (segments.length !== 3) {
    return {
      success: false,
      error: {
        code: 'INVALID_SEGMENT_COUNT',
        message: `Invalid token: expected 3 segments, got ${segments.length}`,
      },
    }
  }
  
  try {
    const header = JSON.parse(decodeBase64Url(segments[0]))
    const payload = JSON.parse(decodeBase64Url(segments[1]))
    
    return {
      success: true,
      header,
      payload,
      signature: segments[2],
      raw: {
        header: segments[0],
        payload: segments[1],
        signature: segments[2],
      },
    }
  } catch (error) {
    // Handle specific decode errors...
  }
}
```

### Timestamp Formatting

```typescript
function formatTimestamp(epoch: number): TimestampDisplay {
  const date = new Date(epoch * 1000)
  
  const localFormatter = new Intl.DateTimeFormat('default', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZoneName: 'short',
  })
  
  const utcFormatter = new Intl.DateTimeFormat('default', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'UTC',
    timeZoneName: 'short',
  })
  
  return {
    unix: epoch,
    localFormatted: localFormatter.format(date),
    utcFormatted: utcFormatter.format(date),
    isExpired: epoch * 1000 < Date.now(),
  }
}
```

## Sample Token

Use this for the "Try Example" button:

```typescript
const SAMPLE_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE4OTM0NTYwMDAsImlzcyI6Imh0dHBzOi8vYXV0aC5leGFtcGxlLmNvbSIsImF1ZCI6Imh0dHBzOi8vYXBpLmV4YW1wbGUuY29tIn0.signature'
```

## Testing

### Unit Test Examples

```typescript
describe('decodeJwt', () => {
  it('decodes a valid JWT token', () => {
    const result = decodeJwt(SAMPLE_TOKEN)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.header.alg).toBe('HS256')
      expect(result.payload.sub).toBe('1234567890')
    }
  })

  it('returns error for invalid segment count', () => {
    const result = decodeJwt('only.two')
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.code).toBe('INVALID_SEGMENT_COUNT')
    }
  })
})
```

## File Checklist

| File | Purpose | Status |
|------|---------|--------|
| `src/services/jwtConverter/types.ts` | Type definitions | ⬜ |
| `src/services/jwtConverter/claimsRegistry.ts` | IANA claims map | ⬜ |
| `src/services/jwtConverter/jwtDecoder.ts` | Decoding logic | ⬜ |
| `src/services/jwtConverter/jwtDecoder.test.ts` | Unit tests | ⬜ |
| `src/pages/utilities/JwtConverter/JwtConverter.tsx` | UI component | ⬜ |
| `src/pages/utilities/JwtConverter/JwtConverter.module.css` | Styles | ⬜ |
| `src/pages/utilities/JwtConverter/JwtConverter.test.tsx` | Component tests | ⬜ |
| `src/config/tabs.ts` | Tab registration | ⬜ |
| `src/types/index.ts` | Type re-exports | ⬜ |

## Next Steps

Run `/speckit.tasks` to generate the detailed task breakdown for implementation.

