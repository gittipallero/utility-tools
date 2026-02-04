/**
 * IANA JWT Claims Registry
 * Feature: 003-jwt-converter
 *
 * Reference: https://www.iana.org/assignments/jwt/jwt.xhtml
 */

import type { ClaimDefinition } from './types'

/**
 * IANA registered JWT claims with human-readable labels.
 */
export const IANA_CLAIMS: Record<string, ClaimDefinition> = {
  // Core claims (RFC 7519)
  iss: { key: 'iss', label: 'Issuer', category: 'core', isTimestamp: false },
  sub: { key: 'sub', label: 'Subject', category: 'core', isTimestamp: false },
  aud: { key: 'aud', label: 'Audience', category: 'core', isTimestamp: false },
  exp: { key: 'exp', label: 'Expiration Time', category: 'core', isTimestamp: true },
  nbf: { key: 'nbf', label: 'Not Before', category: 'core', isTimestamp: true },
  iat: { key: 'iat', label: 'Issued At', category: 'core', isTimestamp: true },
  jti: { key: 'jti', label: 'JWT ID', category: 'core', isTimestamp: false },

  // Profile claims (OpenID Connect Core)
  name: { key: 'name', label: 'Full Name', category: 'profile', isTimestamp: false },
  given_name: { key: 'given_name', label: 'Given Name', category: 'profile', isTimestamp: false },
  family_name: { key: 'family_name', label: 'Family Name', category: 'profile', isTimestamp: false },
  middle_name: { key: 'middle_name', label: 'Middle Name', category: 'profile', isTimestamp: false },
  nickname: { key: 'nickname', label: 'Nickname', category: 'profile', isTimestamp: false },
  preferred_username: {
    key: 'preferred_username',
    label: 'Preferred Username',
    category: 'profile',
    isTimestamp: false,
  },
  profile: { key: 'profile', label: 'Profile URL', category: 'profile', isTimestamp: false },
  picture: { key: 'picture', label: 'Picture URL', category: 'profile', isTimestamp: false },
  website: { key: 'website', label: 'Website', category: 'profile', isTimestamp: false },
  email: { key: 'email', label: 'Email Address', category: 'profile', isTimestamp: false },
  email_verified: {
    key: 'email_verified',
    label: 'Email Verified',
    category: 'profile',
    isTimestamp: false,
  },
  gender: { key: 'gender', label: 'Gender', category: 'profile', isTimestamp: false },
  birthdate: { key: 'birthdate', label: 'Birthdate', category: 'profile', isTimestamp: false },
  zoneinfo: { key: 'zoneinfo', label: 'Timezone', category: 'profile', isTimestamp: false },
  locale: { key: 'locale', label: 'Locale', category: 'profile', isTimestamp: false },
  phone_number: {
    key: 'phone_number',
    label: 'Phone Number',
    category: 'profile',
    isTimestamp: false,
  },
  phone_number_verified: {
    key: 'phone_number_verified',
    label: 'Phone Verified',
    category: 'profile',
    isTimestamp: false,
  },
  address: { key: 'address', label: 'Address', category: 'profile', isTimestamp: false },
  updated_at: { key: 'updated_at', label: 'Last Updated', category: 'profile', isTimestamp: true },

  // OIDC Authentication claims
  azp: { key: 'azp', label: 'Authorized Party', category: 'oidc', isTimestamp: false },
  nonce: { key: 'nonce', label: 'Nonce', category: 'oidc', isTimestamp: false },
  auth_time: { key: 'auth_time', label: 'Authentication Time', category: 'oidc', isTimestamp: true },
  at_hash: { key: 'at_hash', label: 'Access Token Hash', category: 'oidc', isTimestamp: false },
  c_hash: { key: 'c_hash', label: 'Code Hash', category: 'oidc', isTimestamp: false },
  acr: { key: 'acr', label: 'Auth Context Class Ref', category: 'oidc', isTimestamp: false },
  amr: { key: 'amr', label: 'Auth Methods References', category: 'oidc', isTimestamp: false },
  sub_jwk: { key: 'sub_jwk', label: 'Subject Public Key', category: 'oidc', isTimestamp: false },
  cnf: { key: 'cnf', label: 'Confirmation', category: 'oidc', isTimestamp: false },
  sid: { key: 'sid', label: 'Session ID', category: 'oidc', isTimestamp: false },

  // Additional registered claims
  client_id: { key: 'client_id', label: 'Client ID', category: 'oidc', isTimestamp: false },
  scope: { key: 'scope', label: 'Scope', category: 'oidc', isTimestamp: false },
  events: { key: 'events', label: 'Events', category: 'oidc', isTimestamp: false },
  toe: { key: 'toe', label: 'Time of Event', category: 'oidc', isTimestamp: true },
  txn: { key: 'txn', label: 'Transaction ID', category: 'oidc', isTimestamp: false },
  rph: { key: 'rph', label: 'Resource Priority', category: 'oidc', isTimestamp: false },
  vot: { key: 'vot', label: 'Vector of Trust', category: 'oidc', isTimestamp: false },
  vtm: { key: 'vtm', label: 'VoT Trust Mark', category: 'oidc', isTimestamp: false },
  attest: { key: 'attest', label: 'Attestation Level', category: 'oidc', isTimestamp: false },
  origid: { key: 'origid', label: 'Origination ID', category: 'oidc', isTimestamp: false },
  act: { key: 'act', label: 'Actor', category: 'oidc', isTimestamp: false },
  may_act: { key: 'may_act', label: 'Authorized Actor', category: 'oidc', isTimestamp: false },
  jcard: { key: 'jcard', label: 'jCard Data', category: 'oidc', isTimestamp: false },
  roles: { key: 'roles', label: 'Roles', category: 'oidc', isTimestamp: false },
  groups: { key: 'groups', label: 'Groups', category: 'oidc', isTimestamp: false },
  entitlements: { key: 'entitlements', label: 'Entitlements', category: 'oidc', isTimestamp: false },
}

/**
 * Get claim definition by key.
 * @param claimKey - The claim key (e.g., "iss", "exp")
 * @returns ClaimDefinition or null if not registered
 */
export function getClaimDefinition(claimKey: string): ClaimDefinition | null {
  return IANA_CLAIMS[claimKey] ?? null
}

/**
 * Get human-readable label for a claim key.
 * @param claimKey - The claim key (e.g., "iss", "exp")
 * @returns Human-readable label or null if not registered
 */
export function getClaimLabel(claimKey: string): string | null {
  return IANA_CLAIMS[claimKey]?.label ?? null
}

