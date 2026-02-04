/**
 * JWT Converter - Type Contracts
 * Feature: 003-jwt-converter
 *
 * These types define the contract between the service layer and UI components.
 * Implementation in src/services/jwtConverter/ must conform to these interfaces.
 */

// ============================================================================
// JWT Structure Types
// ============================================================================

/**
 * Decoded JWT header.
 * Contains algorithm and token type metadata.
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
 * All standard claims are optional per RFC 7519.
 */
export interface JwtPayload {
  // Core claims (RFC 7519)
  /** Issuer - who created and signed the token */
  iss?: string
  /** Subject - whom the token refers to (typically user ID) */
  sub?: string
  /** Audience - intended recipient(s) of the token */
  aud?: string | string[]
  /** Expiration time - Unix timestamp */
  exp?: number
  /** Not Before - Unix timestamp when token becomes valid */
  nbf?: number
  /** Issued At - Unix timestamp when token was created */
  iat?: number
  /** JWT ID - unique identifier for the token */
  jti?: string

  // Profile claims (OpenID Connect)
  /** Full name */
  name?: string
  /** Given/first name */
  given_name?: string
  /** Family/last name */
  family_name?: string
  /** Email address */
  email?: string
  /** Whether email has been verified */
  email_verified?: boolean
  /** Phone number */
  phone_number?: string
  /** Postal address */
  address?: Record<string, unknown>
  /** Date of birth (YYYY-MM-DD format) */
  birthdate?: string
  /** Timezone (e.g., "Europe/Paris") */
  zoneinfo?: string
  /** Locale (e.g., "en-US") */
  locale?: string
  /** Unix timestamp of last profile update */
  updated_at?: number

  // OIDC Authentication claims
  /** Authorized party - client ID that requested the token */
  azp?: string
  /** Nonce for replay attack prevention */
  nonce?: string
  /** Unix timestamp of authentication event */
  auth_time?: number
  /** Authentication context class reference */
  acr?: string
  /** Authentication methods used */
  amr?: string[]
  /** Confirmation claim (RFC 7800) */
  cnf?: Record<string, unknown>
  /** Session ID */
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
  /** Decoded header object */
  header: JwtHeader
  /** Decoded payload object */
  payload: JwtPayload
  /** Raw signature (base64url encoded, not decoded) */
  signature: string
  /** Original base64url segments for display/copy */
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
  /** Error details */
  error: JwtValidationError
}

/**
 * JWT decode result - either success or failure.
 */
export type JwtDecodeResult = JwtDecodeSuccess | JwtDecodeFailure

// ============================================================================
// Validation Types
// ============================================================================

/**
 * Error codes for JWT validation failures.
 */
export type JwtErrorCode =
  | 'INVALID_SEGMENT_COUNT'
  | 'INVALID_HEADER_BASE64'
  | 'INVALID_PAYLOAD_BASE64'
  | 'INVALID_HEADER_JSON'
  | 'INVALID_PAYLOAD_JSON'
  | 'MISSING_ALGORITHM'

/**
 * Validation error details.
 */
export interface JwtValidationError {
  /** Error type code */
  code: JwtErrorCode
  /** Human-readable error message */
  message: string
  /** Which segment caused the error (if applicable) */
  segment?: 'header' | 'payload' | 'signature'
}

/**
 * Overall validation result.
 */
export interface JwtValidationResult {
  /** Whether the token structure is valid */
  isValid: boolean
  /** Whether the token is expired (exp claim in past) */
  isExpired: boolean
  /** List of validation errors (empty if valid) */
  errors: JwtValidationError[]
}

// ============================================================================
// Display Types
// ============================================================================

/**
 * Formatted timestamp for display.
 * Shows both local and UTC representations.
 */
export interface TimestampDisplay {
  /** Original Unix timestamp value */
  unix: number
  /** Formatted in user's local timezone */
  localFormatted: string
  /** Formatted in UTC */
  utcFormatted: string
  /** Whether this timestamp is in the past (only for exp claim) */
  isExpired?: boolean
}

/**
 * IANA claim definition from registry.
 */
export interface ClaimDefinition {
  /** Claim key (e.g., "iss", "exp") */
  key: string
  /** Human-readable label (e.g., "Issuer", "Expiration Time") */
  label: string
  /** Claim category */
  category: 'core' | 'profile' | 'oidc' | 'custom'
  /** Whether this claim contains a Unix timestamp */
  isTimestamp: boolean
}

/**
 * Enriched claim for display with human-readable labels.
 */
export interface EnrichedClaim {
  /** Original claim key */
  key: string
  /** Claim value (any type) */
  value: unknown
  /** Human-readable label (null if not IANA registered) */
  label: string | null
  /** Full claim definition (null if not IANA registered) */
  definition: ClaimDefinition | null
  /** Whether to display timestamp formatting */
  isTimestamp: boolean
  /** Formatted timestamp (only present if isTimestamp is true) */
  formattedTimestamp?: TimestampDisplay
}

// ============================================================================
// Service Function Signatures
// ============================================================================

/**
 * Decode a JWT token string.
 * @param token - The raw JWT token string
 * @returns Decode result with header, payload, signature or error
 */
export type DecodeJwtFn = (token: string) => JwtDecodeResult

/**
 * Validate JWT token structure without full decode.
 * @param token - The raw JWT token string
 * @returns Validation result with isValid, isExpired, and errors
 */
export type ValidateJwtStructureFn = (token: string) => JwtValidationResult

/**
 * Format a Unix timestamp for display.
 * @param epoch - Unix timestamp in seconds
 * @returns Formatted timestamp with local and UTC representations
 */
export type FormatTimestampFn = (epoch: number) => TimestampDisplay

/**
 * Check if a token is expired based on exp claim.
 * @param payload - Decoded JWT payload
 * @returns true if expired, false if not expired or no exp claim
 */
export type IsTokenExpiredFn = (payload: JwtPayload) => boolean

/**
 * Get a sample JWT token for testing.
 * @returns A valid JWT token string with common claims
 */
export type GetSampleTokenFn = () => string

/**
 * Get human-readable label for a claim key.
 * @param claimKey - The claim key (e.g., "iss", "exp")
 * @returns Human-readable label or null if not registered
 */
export type GetClaimLabelFn = (claimKey: string) => string | null

/**
 * Enrich payload claims with labels and formatted timestamps.
 * @param payload - Decoded JWT payload
 * @returns Array of enriched claims for display
 */
export type EnrichClaimsFn = (payload: JwtPayload) => EnrichedClaim[]

