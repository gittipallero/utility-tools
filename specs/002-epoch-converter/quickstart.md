# Quickstart: Epoch Time Converter

**Feature**: 002-epoch-converter  
**Date**: 2026-02-03

## Quick Reference

### Files to Create

| File | Purpose |
|------|---------|
| `src/services/epochConverter/epochConverter.ts` | Conversion business logic (pure functions) |
| `src/services/epochConverter/types.ts` | Type definitions for conversion |
| `src/services/epochConverter/epochConverter.test.ts` | Unit tests for conversion logic |
| `src/pages/utilities/EpochConverter/EpochConverter.tsx` | UI component (presentation only) |
| `src/pages/utilities/EpochConverter/EpochConverter.module.css` | Styles |
| `src/pages/utilities/EpochConverter/EpochConverter.test.tsx` | Component tests |

### Files to Modify

| File | Change |
|------|--------|
| `src/config/tabs.ts` | Register new tab |
| `src/types/index.ts` | Re-export epoch converter types |

## Registration

Add to `src/config/tabs.ts`:

```typescript
import { EpochConverter } from '../pages/utilities/EpochConverter/EpochConverter'

// In tabRegistry.tabs array:
{
  id: 'epoch-converter',
  label: 'Epoch Converter',
  path: '/utility/epoch-converter',
  component: EpochConverter,
}
```

## Service Layer: `src/services/epochConverter/epochConverter.ts`

All conversion logic resides in the service layer as pure functions.

### Detect Format

```typescript
export function detectEpochFormat(input: string): 'seconds' | 'milliseconds' | 'ambiguous' | null {
  const trimmed = input.trim().replace(/^-/, '') // Remove negative sign for digit count
  if (!/^\d+$/.test(trimmed)) return null
  
  const digitCount = trimmed.length
  if (digitCount <= 10) return 'seconds'
  if (digitCount === 13) return 'milliseconds'
  if (digitCount >= 14) return 'milliseconds' // Truncate high precision
  return 'ambiguous' // 11-12 digits
}
```

### Epoch to Date

```typescript
export function epochToDate(
  input: string,
  format: 'seconds' | 'milliseconds'
): Date | null {
  const value = parseInt(input, 10)
  if (isNaN(value)) return null
  
  const ms = format === 'seconds' ? value * 1000 : value
  const date = new Date(ms)
  
  // Validate reasonable range (year 1-9999)
  if (date.getFullYear() < 1 || date.getFullYear() > 9999) return null
  
  return date
}
```

### Format Output

```typescript
export function formatDateOutput(date: Date): FormattedDateOutput {
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  
  return {
    utcIso: date.toISOString(),
    utcLocale: new Intl.DateTimeFormat('default', {
      dateStyle: 'full',
      timeStyle: 'long',
      timeZone: 'UTC',
    }).format(date),
    localIso: formatLocalIso(date),
    localLocale: new Intl.DateTimeFormat('default', {
      dateStyle: 'full',
      timeStyle: 'long',
      timeZoneName: 'short',
    }).format(date),
    timezone: userTimezone,
  }
}
```

### Date to Epoch (Reverse)

```typescript
export function dateToEpoch(
  dateTimeValue: string,  // From datetime-local input
  timezone: 'utc' | 'local'
): { seconds: number; milliseconds: number } | null {
  if (!dateTimeValue) return null
  
  let date: Date
  if (timezone === 'utc') {
    // Treat input as UTC
    date = new Date(dateTimeValue + 'Z')
  } else {
    // Treat input as local time
    date = new Date(dateTimeValue)
  }
  
  if (isNaN(date.getTime())) return null
  
  return {
    seconds: Math.floor(date.getTime() / 1000),
    milliseconds: date.getTime(),
  }
}
```

## UI Structure

```
┌────────────────────────────────────────────────────────┐
│  Epoch Time Converter                                   │
├────────────────────────────────────────────────────────┤
│                                                        │
│  ┌──────────────────────────────────────────────────┐ │
│  │  Epoch → Date/Time                               │ │
│  │  ┌────────────────────────────────────────────┐  │ │
│  │  │ Enter epoch timestamp: [_______________]   │  │ │
│  │  │ Detected: seconds ○ milliseconds           │  │ │
│  │  └────────────────────────────────────────────┘  │ │
│  │                                                  │ │
│  │  UTC                                             │ │
│  │  ├─ ISO: 2021-01-01T00:00:00.000Z               │ │
│  │  └─ Local: January 1, 2021 at 12:00:00 AM UTC   │ │
│  │                                                  │ │
│  │  Local Time (Europe/Helsinki)                    │ │
│  │  ├─ ISO: 2021-01-01T02:00:00.000+02:00          │ │
│  │  └─ Local: January 1, 2021 at 2:00:00 AM EET    │ │
│  └──────────────────────────────────────────────────┘ │
│                                                        │
│  ┌──────────────────────────────────────────────────┐ │
│  │  Date/Time → Epoch                               │ │
│  │  ┌────────────────────────────────────────────┐  │ │
│  │  │ [📅 2021-01-01 00:00        ]              │  │ │
│  │  │ ● UTC  ○ Local time                        │  │ │
│  │  └────────────────────────────────────────────┘  │ │
│  │                                                  │ │
│  │  Epoch (seconds):      1609459200               │ │
│  │  Epoch (milliseconds): 1609459200000            │ │
│  └──────────────────────────────────────────────────┘ │
│                                                        │
└────────────────────────────────────────────────────────┘
```

## Test Cases

### Epoch to Date

| Input | Format | Expected UTC Output |
|-------|--------|---------------------|
| `0` | seconds | 1970-01-01T00:00:00.000Z |
| `1609459200` | seconds | 2021-01-01T00:00:00.000Z |
| `1609459200000` | milliseconds | 2021-01-01T00:00:00.000Z |
| `-86400` | seconds | 1969-12-31T00:00:00.000Z |
| `abc` | - | Error: invalid input |
| `16094592000` | ambiguous | Prompt for format selection |

### Date to Epoch

| Input | Timezone | Expected Seconds |
|-------|----------|------------------|
| `2021-01-01T00:00` | UTC | 1609459200 |
| `2021-01-01T02:00` | Local (UTC+2) | 1609459200 |
| `1970-01-01T00:00` | UTC | 0 |

