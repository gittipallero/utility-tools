# Data Model: Epoch Time Converter

**Feature**: 002-epoch-converter  
**Date**: 2026-02-03

## Overview

This utility is stateless (no persistence). All data exists as React component state during the user session.

## Component State

### EpochConverter State

```typescript
interface EpochConverterState {
  // Epoch → Human-Readable section
  epochInput: string // Raw user input (may contain invalid chars)
  detectedFormat: 'seconds' | 'milliseconds' | 'ambiguous' | null
  formatOverride: 'seconds' | 'milliseconds' | null // User selection for ambiguous

  // Human-Readable → Epoch section
  dateTimeInput: string // Value from datetime-local input
  inputTimezone: 'utc' | 'local' // User's timezone selection

  // Shared
  conversionError: string | null // Validation error message
}
```

### Initial State

```typescript
const initialState: EpochConverterState = {
  epochInput: '',
  detectedFormat: null,
  formatOverride: null,
  dateTimeInput: '',
  inputTimezone: 'local', // Default to user's local timezone
  conversionError: null,
}
```

## Derived Values (Computed, Not Stored)

These values are calculated on each render, not stored in state:

### From Epoch Input

```typescript
interface EpochConversionResult {
  isValid: boolean
  utcDate: Date | null

  // Display strings
  utcIso: string // "2021-01-01T00:00:00.000Z"
  utcLocale: string // "January 1, 2021 at 12:00:00 AM UTC"
  localIso: string // "2021-01-01T02:00:00.000+02:00"
  localLocale: string // "January 1, 2021 at 2:00:00 AM EET"

  // Metadata
  detectedFormat: 'seconds' | 'milliseconds' | 'ambiguous'
  timezone: string // "Europe/Helsinki"
}
```

### From DateTime Input

```typescript
interface ReverseConversionResult {
  isValid: boolean

  // Display strings
  epochSeconds: string // "1609459200"
  epochMilliseconds: string // "1609459200000"
}
```

## Type Definitions

Defined in `src/services/epochConverter/types.ts` and re-exported from `src/types/index.ts`:

```typescript
/**
 * Detected epoch format based on digit count.
 */
export type EpochFormat = 'seconds' | 'milliseconds' | 'ambiguous'

/**
 * Timezone context for reverse conversion.
 */
export type TimezoneContext = 'utc' | 'local'

/**
 * Result of epoch to date conversion.
 */
export interface EpochToDateResult {
  success: true
  date: Date
  format: Exclude<EpochFormat, 'ambiguous'>
} | {
  success: false
  error: string
  format?: 'ambiguous'
}

/**
 * Result of date to epoch conversion.
 */
export interface DateToEpochResult {
  success: true
  seconds: number
  milliseconds: number
} | {
  success: false
  error: string
}
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    UI LAYER (EpochConverter.tsx)                        │
├─────────────────────────────────────────────────────────────────────────┤
│  State: epochInput, dateTimeInput, inputTimezone, formatOverride        │
│                                                                         │
│  ┌─────────────────┐                                                    │
│  │  User Input     │                                                    │
│  │  (onChange)     │                                                    │
│  └────────┬────────┘                                                    │
│           │                                                             │
│           ▼                                                             │
│  ┌─────────────────┐      Calls service functions                       │
│  │  Update State   │─────────────────────────────────────────────┐      │
│  └─────────────────┘                                             │      │
│                                                                  │      │
└──────────────────────────────────────────────────────────────────│──────┘
                                                                   │
                                                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                SERVICE LAYER (epochConverter.ts)                        │
├─────────────────────────────────────────────────────────────────────────┤
│  Pure functions - no side effects, no state                             │
│                                                                         │
│  EPOCH → DATE:                                                          │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────┐ │
│  │ detectEpoch     │───▶│ epochToDate()   │───▶│ formatDateFor       │ │
│  │ Format()        │    │                 │    │ Display()           │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────────┘ │
│                                                          │              │
│  DATE → EPOCH:                                           │              │
│  ┌─────────────────┐    ┌─────────────────┐              │              │
│  │ parseDateTime() │───▶│ dateToEpoch()   │              │              │
│  │ (with timezone) │    │                 │              │              │
│  └─────────────────┘    └─────────────────┘              │              │
│                                                          │              │
└──────────────────────────────────────────────────────────│──────────────┘
                                                           │
                                                           ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    UI LAYER (renders results)                           │
├─────────────────────────────────────────────────────────────────────────┤
│  Displays: utcIso, utcLocale, localIso, localLocale, epochSeconds, etc. │
└─────────────────────────────────────────────────────────────────────────┘
```

## Validation Rules

| Field         | Validation                          | Error Message                           |
| ------------- | ----------------------------------- | --------------------------------------- |
| epochInput    | Must be numeric (allow leading `-`) | "Please enter a valid number"           |
| epochInput    | Must be within safe range           | "Value out of range (year 1970-9999)"   |
| epochInput    | 11-12 digits without formatOverride | "Please select seconds or milliseconds" |
| dateTimeInput | Must be valid datetime-local value  | "Please enter a valid date and time"    |
