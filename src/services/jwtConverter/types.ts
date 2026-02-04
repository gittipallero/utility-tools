/**
 * JWT Converter - Type Definitions
 * Feature: 003-jwt-converter
 */

// ============================================================================
// JWT Structure Types
// ============================================================================

/**
 * Decoded JWT header.
 */
export interface JwtHeader {
  /** Algorithm used for signing (e.g., "HS256", "RS256") */
  alg: string
  /** Token type, typically "JWT" */
  typ?: string
  /** Additional header fields */
  [key: string]: unknown
}

/**
 * Decoded JWT payload with standard IANA claims.
 */
export interface JwtPayload {
  // Core claims (RFC 7519)
  iss?: string
  sub?: string
  aud?: string | string[]
  exp?: number
  nbf?: number
  iat?: number
  jti?: string

  // Profile claims (OpenID Connect)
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

  // OIDC Authentication claims
  azp?: string
  nonce?: string
  auth_time?: number
  acr?: string
  amr?: string[]
  cnf?: Record<string, unknown>
  sid?: string

  /** Custom claims */
  [key: string]: unknown
}

// ============================================================================
// Decode Result Types
// ============================================================================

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

// ============================================================================
// Validation Types
// ============================================================================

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
  | 'EMPTY_INPUT'

/**
 * Validation error structure.
 */
export interface JwtValidationError {
  code: JwtErrorCode
  message: string
  segment?: 'header' | 'payload' | 'signature'
}

/**
 * Overall validation result.
 */
export interface JwtValidationResult {
  isValid: boolean
  isExpired: boolean
  errors: JwtValidationError[]
}

// ============================================================================
// Display Types
// ============================================================================

/**
 * Formatted timestamp for display.
 */
export interface TimestampDisplay {
  unix: number
  localFormatted: string
  utcFormatted: string
  isExpired?: boolean
}

/**
 * Claim category.
 */
export type ClaimCategory = 'core' | 'profile' | 'oidc' | 'custom'

/**
 * IANA claim definition.
 */
export interface ClaimDefinition {
  key: string
  label: string
  category: ClaimCategory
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

