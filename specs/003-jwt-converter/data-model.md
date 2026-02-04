# Data Model: JWT Converter

**Feature**: 003-jwt-converter  
**Date**: 2026-02-03

## Overview

This utility is stateless (no persistence). All data exists as React component state during the user session.

## Component State

### JwtConverter State

```typescript
interface JwtConverterState {
  // Input
  tokenInput: string // Raw user input (may be empty or invalid)

  // UI feedback
  copyFeedback: { section: 'header' | 'payload'; message: string } | null
}
```

### Initial State

```typescript
const initialState: JwtConverterState = {
  tokenInput: '',
  copyFeedback: null,
}
```

## Derived Values (Computed, Not Stored)

These values are calculated on each render, not stored in state:

### From Token Input

```typescript
interface JwtDecodeResult {
  success: true
  header: JwtHeader
  payload: JwtPayload
  signature: string // Raw base64url string
  raw: {
    header: string // Original base64url segment
    payload: string // Original base64url segment
    signature: string // Original base64url segment
  }
} | {
  success: false
  error: JwtValidationError
}

interface JwtHeader {
  alg: string // Algorithm (e.g., "HS256", "RS256")
  typ?: string // Token type (usually "JWT")
  [key: string]: unknown // Additional header fields
}

interface JwtPayload {
  // Standard IANA claims (all optional)
  iss?: string // Issuer
  sub?: string // Subject
  aud?: string | string[] // Audience
  exp?: number // Expiration time
  nbf?: number // Not before
  iat?: number // Issued at
  jti?: string // JWT ID

  // Custom claims
  [key: string]: unknown
}
```

### Validation Result

```typescript
interface JwtValidationResult {
  isValid: boolean
  isExpired: boolean
  errors: JwtValidationError[]
}

interface JwtValidationError {
  code: 'INVALID_SEGMENT_COUNT'
    | 'INVALID_HEADER_BASE64'
    | 'INVALID_PAYLOAD_BASE64'
    | 'INVALID_HEADER_JSON'
    | 'INVALID_PAYLOAD_JSON'
    | 'MISSING_ALGORITHM'
  message: string
  segment?: 'header' | 'payload' | 'signature'
}
```

### Enriched Claims Display

```typescript
interface EnrichedClaim {
  key: string // Original claim key (e.g., "iss")
  value: unknown // Claim value
  label: string | null // Human-readable label or null if not IANA registered
  isTimestamp: boolean // Whether to show timestamp formatting
  formattedTimestamp?: TimestampDisplay // Only present if isTimestamp
}

interface TimestampDisplay {
  unix: number
  localFormatted: string // "Jan 1, 2021, 2:00:00 AM EET"
  utcFormatted: string // "Jan 1, 2021, 12:00:00 AM UTC"
  isExpired?: boolean // Only for exp claim
}
```

## Type Definitions

Defined in `src/services/jwtConverter/types.ts` and re-exported from `src/types/index.ts`:

```typescript
/**
 * Decoded JWT header.
 */
export interface JwtHeader {
  alg: string
  typ?: string
  [key: string]: unknown
}

/**
 * Decoded JWT payload with standard IANA claims.
 */
export interface JwtPayload {
  iss?: string
  sub?: string
  aud?: string | string[]
  exp?: number
  nbf?: number
  iat?: number
  jti?: string
  name?: string
  given_name?: string
  family_name?: string
  email?: string
  email_verified?: boolean
  phone_number?: string
  address?: Record<string, unknown>
  birthdate?: string
  zoneinfo?: string
  locale?: string
  updated_at?: number
  azp?: string
  nonce?: string
  auth_time?: number
  acr?: string
  amr?: string[]
  cnf?: Record<string, unknown>
  sid?: string
  [key: string]: unknown
}

/**
 * Successful JWT decode result.
 */
export interface JwtDecodeSuccess {
  success: true
  header: JwtHeader
  payload: JwtPayload
  signature: string
  raw: {
    header: string
    payload: string
    signature: string
  }
}

/**
 * Failed JWT decode result.
 */
export interface JwtDecodeFailure {
  success: false
  error: JwtValidationError
}

/**
 * JWT decode result union type.
 */
export type JwtDecodeResult = JwtDecodeSuccess | JwtDecodeFailure

/**
 * Validation error codes.
 */
export type JwtErrorCode =
  | 'INVALID_SEGMENT_COUNT'
  | 'INVALID_HEADER_BASE64'
  | 'INVALID_PAYLOAD_BASE64'
  | 'INVALID_HEADER_JSON'
  | 'INVALID_PAYLOAD_JSON'
  | 'MISSING_ALGORITHM'

/**
 * Validation error structure.
 */
export interface JwtValidationError {
  code: JwtErrorCode
  message: string
  segment?: 'header' | 'payload' | 'signature'
}

/**
 * Timestamp display format for time-based claims.
 */
export interface TimestampDisplay {
  unix: number
  localFormatted: string
  utcFormatted: string
  isExpired?: boolean
}

/**
 * IANA claim definition.
 */
export interface ClaimDefinition {
  key: string
  label: string
  category: 'core' | 'profile' | 'oidc' | 'custom'
  isTimestamp: boolean
}

/**
 * Enriched claim for display.
 */
export interface EnrichedClaim {
  key: string
  value: unknown
  label: string | null
  definition: ClaimDefinition | null
  isTimestamp: boolean
  formattedTimestamp?: TimestampDisplay
}
```

## Data Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    UI LAYER (JwtConverter.tsx)                          │
├─────────────────────────────────────────────────────────────────────────┤
│  State: tokenInput, copyFeedback                                        │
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
│  ┌─────────────────┐                                             │      │
│  │  "Try Example"  │──── getSampleToken() ───────────────────────┤      │
│  │  Button Click   │                                             │      │
│  └─────────────────┘                                             │      │
│                                                                  │      │
└──────────────────────────────────────────────────────────────────│──────┘
                                                                   │
                                                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                SERVICE LAYER (jwtDecoder.ts)                            │
├─────────────────────────────────────────────────────────────────────────┤
│  Pure functions - no side effects, no state                             │
│                                                                         │
│  DECODE FLOW:                                                           │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────┐ │
│  │ validateJwt     │───▶│ decodeJwt()     │───▶│ enrichClaims()      │ │
│  │ Structure()     │    │                 │    │                     │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────────┘ │
│         │                      │                        │              │
│         ▼                      ▼                        ▼              │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────┐ │
│  │ Split by '.'    │    │ decodeBase64Url │    │ getClaimLabel()     │ │
│  │ Validate count  │    │ JSON.parse      │    │ formatTimestamp()   │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────────┘ │
│                                                                         │
│  HELPER FUNCTIONS:                                                      │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────┐ │
│  │ getSampleToken()│    │ isTokenExpired()│    │ copyToClipboard()   │ │
│  └─────────────────┘    └─────────────────┘    └─────────────────────┘ │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
                                                           │
                                                           ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    UI LAYER (renders results)                           │
├─────────────────────────────────────────────────────────────────────────┤
│  Displays:                                                              │
│  - Validation status badges (Valid/Invalid/Expired)                     │
│  - Header section (formatted JSON + copy button)                        │
│  - Payload section (enriched claims + formatted JSON + copy button)     │
│  - Signature section (raw base64url string)                             │
└─────────────────────────────────────────────────────────────────────────┘
```

## Validation Rules

| Check              | Validation                                    | Error Message                              |
| ------------------ | --------------------------------------------- | ------------------------------------------ |
| Empty input        | `tokenInput.trim().length === 0`              | (Show placeholder, no error)               |
| Segment count      | `token.split('.').length !== 3`               | "Invalid token: expected 3 segments"       |
| Header base64      | `decodeBase64Url(header)` throws              | "Invalid header: not valid base64"         |
| Payload base64     | `decodeBase64Url(payload)` throws             | "Invalid payload: not valid base64"        |
| Header JSON        | `JSON.parse(headerString)` throws             | "Invalid header: not valid JSON"           |
| Payload JSON       | `JSON.parse(payloadString)` throws            | "Invalid payload: not valid JSON"          |
| Missing algorithm  | `!header.alg`                                 | "Invalid header: missing algorithm"        |
| Token expired      | `payload.exp && payload.exp * 1000 < now`     | (Show "Expired" badge, not error)          |

## Claims Registry Structure

```typescript
// In claimsRegistry.ts
export const IANA_CLAIMS: Record<string, ClaimDefinition> = {
  // Core claims
  iss: { key: 'iss', label: 'Issuer', category: 'core', isTimestamp: false },
  sub: { key: 'sub', label: 'Subject', category: 'core', isTimestamp: false },
  aud: { key: 'aud', label: 'Audience', category: 'core', isTimestamp: false },
  exp: { key: 'exp', label: 'Expiration Time', category: 'core', isTimestamp: true },
  nbf: { key: 'nbf', label: 'Not Before', category: 'core', isTimestamp: true },
  iat: { key: 'iat', label: 'Issued At', category: 'core', isTimestamp: true },
  jti: { key: 'jti', label: 'JWT ID', category: 'core', isTimestamp: false },

  // Profile claims
  name: { key: 'name', label: 'Full Name', category: 'profile', isTimestamp: false },
  given_name: { key: 'given_name', label: 'Given Name', category: 'profile', isTimestamp: false },
  family_name: { key: 'family_name', label: 'Family Name', category: 'profile', isTimestamp: false },
  email: { key: 'email', label: 'Email Address', category: 'profile', isTimestamp: false },
  // ... additional claims
}
```

