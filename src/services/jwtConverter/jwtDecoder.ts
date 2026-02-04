/**
 * JWT Decoder Service
 * Feature: 003-jwt-converter
 *
 * Pure functions for JWT decoding, validation, and formatting.
 */

import type {
  JwtDecodeResult,
  JwtHeader,
  JwtPayload,
  JwtValidationResult,
  TimestampDisplay,
  EnrichedClaim,
} from './types'
import { getClaimDefinition } from './claimsRegistry'

// ============================================================================
// Base64URL Decoding
// ============================================================================

/**
 * Convert base64url to standard base64 and decode.
 * @param input - Base64url encoded string
 * @returns Decoded UTF-8 string
 * @throws Error if input is not valid base64url
 */
export function decodeBase64Url(input: string): string {
  // Convert base64url to base64
  let base64 = input.replace(/-/g, '+').replace(/_/g, '/')

  // Add padding if necessary
  const padding = base64.length % 4
  if (padding) {
    base64 += '='.repeat(4 - padding)
  }

  // Decode base64 to binary string
  const binaryString = atob(base64)

  // Convert binary string to UTF-8
  const bytes = Uint8Array.from(binaryString, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

/**
 * Safely parse JSON string.
 * @param input - JSON string to parse
 * @returns Parsed object or null if invalid
 */
export function parseJsonSafely(input: string): object | null {
  try {
    const parsed = JSON.parse(input)
    if (typeof parsed === 'object' && parsed !== null) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

// ============================================================================
// JWT Decoding
// ============================================================================

/**
 * Decode a JWT token string.
 * @param token - The raw JWT token string
 * @returns Decode result with header, payload, signature or error
 */
export function decodeJwt(token: string): JwtDecodeResult {
  const trimmed = token.trim()

  // Check for empty input
  if (!trimmed) {
    return {
      success: false,
      error: {
        code: 'EMPTY_INPUT',
        message: 'Please enter a JWT token',
      },
    }
  }

  // Split into segments
  const segments = trimmed.split('.')

  if (segments.length !== 3) {
    return {
      success: false,
      error: {
        code: 'INVALID_SEGMENT_COUNT',
        message: `Invalid token: expected 3 segments separated by dots, got ${segments.length}`,
      },
    }
  }

  // We already verified segments.length === 3, so these are guaranteed to exist
  const headerRaw = segments[0] as string
  const payloadRaw = segments[1] as string
  const signatureRaw = segments[2] as string

  // Decode header
  let headerString: string
  try {
    headerString = decodeBase64Url(headerRaw)
  } catch {
    return {
      success: false,
      error: {
        code: 'INVALID_HEADER_BASE64',
        message: 'Invalid header: not valid base64url encoding',
        segment: 'header',
      },
    }
  }

  const header = parseJsonSafely(headerString) as JwtHeader | null
  if (!header) {
    return {
      success: false,
      error: {
        code: 'INVALID_HEADER_JSON',
        message: 'Invalid header: not valid JSON',
        segment: 'header',
      },
    }
  }

  // Check for required algorithm field
  if (!header.alg) {
    return {
      success: false,
      error: {
        code: 'MISSING_ALGORITHM',
        message: 'Invalid header: missing "alg" (algorithm) field',
        segment: 'header',
      },
    }
  }

  // Decode payload
  let payloadString: string
  try {
    payloadString = decodeBase64Url(payloadRaw)
  } catch {
    return {
      success: false,
      error: {
        code: 'INVALID_PAYLOAD_BASE64',
        message: 'Invalid payload: not valid base64url encoding',
        segment: 'payload',
      },
    }
  }

  const payload = parseJsonSafely(payloadString) as JwtPayload | null
  if (!payload) {
    return {
      success: false,
      error: {
        code: 'INVALID_PAYLOAD_JSON',
        message: 'Invalid payload: not valid JSON',
        segment: 'payload',
      },
    }
  }

  return {
    success: true,
    header,
    payload,
    signature: signatureRaw,
    raw: {
      header: headerRaw,
      payload: payloadRaw,
      signature: signatureRaw,
    },
  }
}

// ============================================================================
// Validation
// ============================================================================

/**
 * Validate JWT token structure without full decode.
 * @param token - The raw JWT token string
 * @returns Validation result with isValid, isExpired, and errors
 */
export function validateJwtStructure(token: string): JwtValidationResult {
  const decodeResult = decodeJwt(token)

  if (!decodeResult.success) {
    return {
      isValid: false,
      isExpired: false,
      errors: [decodeResult.error],
    }
  }

  const isExpired = isTokenExpired(decodeResult.payload)

  return {
    isValid: true,
    isExpired,
    errors: [],
  }
}

/**
 * Check if a token is expired based on exp claim.
 * @param payload - Decoded JWT payload
 * @returns true if expired, false if not expired or no exp claim
 */
export function isTokenExpired(payload: JwtPayload): boolean {
  if (typeof payload.exp !== 'number') {
    return false
  }
  // exp is in seconds, Date.now() is in milliseconds
  return payload.exp * 1000 < Date.now()
}

// ============================================================================
// Timestamp Formatting
// ============================================================================

/**
 * Format a Unix timestamp for display.
 * @param epoch - Unix timestamp in seconds
 * @returns Formatted timestamp with local and UTC representations
 */
export function formatTimestamp(epoch: number): TimestampDisplay {
  const date = new Date(epoch * 1000)

  // Using individual options instead of dateStyle/timeStyle to allow timeZoneName
  const formatOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  }

  const localFormatter = new Intl.DateTimeFormat('default', formatOptions)

  const utcFormatter = new Intl.DateTimeFormat('default', {
    ...formatOptions,
    timeZone: 'UTC',
  })

  return {
    unix: epoch,
    localFormatted: localFormatter.format(date),
    utcFormatted: utcFormatter.format(date),
    isExpired: epoch * 1000 < Date.now(),
  }
}

// ============================================================================
// Claims Enrichment
// ============================================================================

/**
 * Enrich payload claims with labels and formatted timestamps.
 * @param payload - Decoded JWT payload
 * @returns Array of enriched claims for display
 */
export function enrichClaims(payload: JwtPayload): EnrichedClaim[] {
  return Object.entries(payload).map(([key, value]) => {
    const definition = getClaimDefinition(key)
    const isTimestamp = definition?.isTimestamp ?? false

    const enrichedClaim: EnrichedClaim = {
      key,
      value,
      label: definition?.label ?? null,
      definition,
      isTimestamp,
    }

    // Add formatted timestamp if applicable
    if (isTimestamp && typeof value === 'number') {
      enrichedClaim.formattedTimestamp = formatTimestamp(value)
    }

    return enrichedClaim
  })
}

// ============================================================================
// Sample Token
// ============================================================================

/**
 * Get a sample JWT token for testing.
 * This token contains common claims and is NOT expired (exp set far in future).
 * @returns A valid JWT token string with common claims
 */
export function getSampleToken(): string {
  // Header: {"alg":"HS256","typ":"JWT"}
  const header = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'

  // Payload with common claims (exp set to year 2030)
  // {
  //   "sub": "1234567890",
  //   "name": "Jane Doe",
  //   "email": "jane.doe@example.com",
  //   "iss": "https://auth.example.com",
  //   "aud": "https://api.example.com",
  //   "iat": 1704067200,  // 2024-01-01 00:00:00 UTC
  //   "exp": 1893456000,  // 2030-01-01 00:00:00 UTC
  //   "roles": ["admin", "user"]
  // }
  const payload =
    'eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkphbmUgRG9lIiwiZW1haWwiOiJqYW5lLmRvZUBleGFtcGxlLmNvbSIsImlzcyI6Imh0dHBzOi8vYXV0aC5leGFtcGxlLmNvbSIsImF1ZCI6Imh0dHBzOi8vYXBpLmV4YW1wbGUuY29tIiwiaWF0IjoxNzA0MDY3MjAwLCJleHAiOjE4OTM0NTYwMDAsInJvbGVzIjpbImFkbWluIiwidXNlciJdfQ'

  // Signature (placeholder - not cryptographically valid but structurally correct)
  const signature = 'SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'

  return `${header}.${payload}.${signature}`
}
