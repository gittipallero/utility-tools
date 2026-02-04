# Research: Epoch Time Converter

**Feature**: 002-epoch-converter  
**Date**: 2026-02-03

## Overview

Research findings for implementing a bi-directional epoch time converter utility.

## Epoch Time Fundamentals

### What is Epoch Time?

- Unix epoch: January 1, 1970, 00:00:00 UTC
- **Seconds format**: 10 digits (covers years ~1970-2286)
- **Milliseconds format**: 13 digits (same range, with ms precision)
- Negative values represent dates before 1970

### Common Timestamp Ranges

| Format | Digit Count | Example | Represents |
|--------|-------------|---------|------------|
| Seconds | 10 | `1609459200` | 2021-01-01 00:00:00 UTC |
| Milliseconds | 13 | `1609459200000` | 2021-01-01 00:00:00.000 UTC |
| Ambiguous | 11-12 | `16094592000` | Could be either (future seconds or past ms) |
| Microseconds | 16 | `1609459200000000` | Not standard in JS |

### Edge Cases

| Value | Interpretation |
|-------|----------------|
| `0` | 1970-01-01 00:00:00 UTC |
| `-86400` | 1969-12-31 00:00:00 UTC |
| `253402300799` | 9999-12-31 23:59:59 UTC (max safe date) |
| `NaN`, empty, letters | Invalid input |

## JavaScript Date API Capabilities

### Native Date Handling

```typescript
// Seconds to Date
new Date(epochSeconds * 1000)

// Milliseconds to Date
new Date(epochMilliseconds)

// Date to Epoch
Math.floor(date.getTime() / 1000) // seconds
date.getTime() // milliseconds
```

### Browser Timezone Detection

```typescript
Intl.DateTimeFormat().resolvedOptions().timeZone
// Returns: "Europe/Helsinki", "America/New_York", etc.
```

### Locale-Aware Formatting

```typescript
const formatter = new Intl.DateTimeFormat('default', {
  dateStyle: 'full',
  timeStyle: 'long',
  timeZone: 'UTC', // or undefined for local
  timeZoneName: 'short'
})
formatter.format(date)
// "Friday, January 1, 2021 at 12:00:00 AM UTC"
```

### ISO 8601 Formatting

```typescript
date.toISOString() // "2021-01-01T00:00:00.000Z" (always UTC)

// For local ISO with offset:
const tzOffset = -date.getTimezoneOffset()
const offsetStr = `${tzOffset >= 0 ? '+' : '-'}${String(Math.abs(Math.floor(tzOffset / 60))).padStart(2, '0')}:${String(Math.abs(tzOffset % 60)).padStart(2, '0')}`
```

## Browser Input Types

### datetime-local Input

- Native browser date/time picker
- Format: `YYYY-MM-DDTHH:mm` (local time, no timezone)
- Widely supported in modern browsers
- Accessible (keyboard navigation, screen reader support)

```html
<input type="datetime-local" value="2021-01-01T00:00" />
```

### Limitations

- No timezone selector built-in (need separate UI for UTC/local toggle)
- Seconds precision requires `step="1"` attribute
- No milliseconds precision in native input

## Decisions Made

| Topic | Decision | Rationale |
|-------|----------|-----------|
| Date library | Native JS Date + Intl | No external dependency; sufficient for epoch conversion |
| Timezone handling | Browser's `Intl` API | Automatic detection, locale-aware formatting |
| Reverse conversion input | `datetime-local` + radio buttons | Native accessibility, simple timezone toggle |
| Ambiguous value handling | Explicit user selection | Prevents silent errors from heuristic guessing |

## References

- [MDN: Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [MDN: Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
- [Unix Time (Wikipedia)](https://en.wikipedia.org/wiki/Unix_time)

