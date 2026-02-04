# Research: JWT Converter

**Feature**: 003-jwt-converter  
**Date**: 2026-02-03

## Overview

Research findings for implementing a JWT (JSON Web Token) decoder utility.

## JWT Fundamentals

### What is a JWT?

A JSON Web Token (JWT) is a compact, URL-safe means of representing claims between two parties. It consists of three base64url-encoded segments separated by dots (`.`):

```
HEADER.PAYLOAD.SIGNATURE
```

### JWT Structure

| Segment   | Purpose                                    | Encoded Form                                     |
| --------- | ------------------------------------------ | ------------------------------------------------ |
| Header    | Algorithm and token type metadata          | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`           |
| Payload   | Claims (user data, expiration, etc.)       | `eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6...`        |
| Signature | Verification hash (requires secret key)    | `SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`   |

### Base64URL Encoding

JWT uses **base64url** encoding, which differs from standard base64:

| Standard Base64 | Base64URL |
| --------------- | --------- |
| `+`             | `-`       |
| `/`             | `_`       |
| `=` (padding)   | Omitted   |

### Decoding Process

```typescript
// Convert base64url to standard base64
function base64UrlToBase64(base64url: string): string {
  let base64 = base64url.replace(/-/g, '+').replace(/_/g, '/')
  // Add padding if necessary
  const padding = base64.length % 4
  if (padding) {
    base64 += '='.repeat(4 - padding)
  }
  return base64
}

// Decode and parse JSON
function decodeSegment(segment: string): object {
  const base64 = base64UrlToBase64(segment)
  const json = atob(base64)
  return JSON.parse(json)
}
```

## IANA Registered Claims

The IANA maintains a registry of standard JWT claims. These are the most common:

### Core Claims (RFC 7519)

| Claim | Name           | Type   | Description                                |
| ----- | -------------- | ------ | ------------------------------------------ |
| `iss` | Issuer         | String | Entity that issued the token               |
| `sub` | Subject        | String | Subject of the token (typically user ID)   |
| `aud` | Audience       | String | Intended recipient(s) of the token         |
| `exp` | Expiration     | Number | Unix timestamp when token expires          |
| `nbf` | Not Before     | Number | Unix timestamp when token becomes valid    |
| `iat` | Issued At      | Number | Unix timestamp when token was issued       |
| `jti` | JWT ID         | String | Unique identifier for the token            |

### OpenID Connect Claims

| Claim             | Name               | Type    | Description                              |
| ----------------- | ------------------ | ------- | ---------------------------------------- |
| `name`            | Full Name          | String  | User's full name                         |
| `given_name`      | Given Name         | String  | User's first name                        |
| `family_name`     | Family Name        | String  | User's last name                         |
| `email`           | Email              | String  | User's email address                     |
| `email_verified`  | Email Verified     | Boolean | Whether email has been verified          |
| `phone_number`    | Phone Number       | String  | User's phone number                      |
| `address`         | Address            | Object  | User's postal address                    |
| `birthdate`       | Birthdate          | String  | User's date of birth (YYYY-MM-DD)        |
| `zoneinfo`        | Timezone           | String  | User's timezone (e.g., "Europe/Paris")   |
| `locale`          | Locale             | String  | User's locale (e.g., "en-US")            |
| `updated_at`      | Last Updated       | Number  | Unix timestamp of last profile update    |

### OIDC Authentication Claims

| Claim       | Name                     | Type   | Description                              |
| ----------- | ------------------------ | ------ | ---------------------------------------- |
| `azp`       | Authorized Party         | String | Client ID that requested the token       |
| `nonce`     | Nonce                    | String | Value used to prevent replay attacks     |
| `auth_time` | Authentication Time      | Number | Unix timestamp of authentication         |
| `acr`       | Auth Context Class Ref   | String | Authentication assurance level           |
| `amr`       | Auth Methods References  | Array  | Methods used for authentication          |
| `sid`       | Session ID               | String | Session identifier                       |

## JavaScript APIs

### Base64 Decoding

```typescript
// Browser native - works for ASCII
const decoded = atob(base64String)

// For Unicode content (rare in JWTs but possible)
function decodeBase64Unicode(base64: string): string {
  const binaryString = atob(base64)
  const bytes = Uint8Array.from(binaryString, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}
```

### Timestamp Formatting

```typescript
const formatter = new Intl.DateTimeFormat('default', {
  dateStyle: 'medium',
  timeStyle: 'medium',
  timeZone: 'UTC', // or undefined for local
  timeZoneName: 'short',
})

const date = new Date(epochSeconds * 1000)
formatter.format(date)
// "Jan 1, 2021, 12:00:00 AM UTC"
```

### Clipboard API

```typescript
// Modern browsers (async)
await navigator.clipboard.writeText(jsonString)

// Check support
const supported = 'clipboard' in navigator && 'writeText' in navigator.clipboard
```

## Validation Considerations

### Structure Validation (What We Can Check)

1. **Segment count**: Must have exactly 3 parts
2. **Base64URL validity**: Each segment must be valid base64url
3. **JSON validity**: Header and payload must parse as valid JSON
4. **Required header fields**: Must have `alg` claim
5. **Expiration**: If `exp` exists, check if expired

### Signature Validation (Out of Scope)

- **Cannot verify without secret key**: Signature verification requires the secret (HS256) or public key (RS256)
- **Different algorithms**: HS256, RS256, ES256, etc. each require different verification
- **This tool focuses on inspection, not verification**

## Common Error Scenarios

| Error                         | Cause                                      | User Message                              |
| ----------------------------- | ------------------------------------------ | ----------------------------------------- |
| Wrong segment count           | Missing or extra `.` separators            | "Invalid token: expected 3 segments"      |
| Invalid base64 in header      | Corrupted or modified header               | "Invalid header: not valid base64"        |
| Invalid base64 in payload     | Corrupted or modified payload              | "Invalid payload: not valid base64"       |
| Invalid JSON in header        | Decoded content isn't valid JSON           | "Invalid header: not valid JSON"          |
| Invalid JSON in payload       | Decoded content isn't valid JSON           | "Invalid payload: not valid JSON"         |
| Missing algorithm             | Header lacks `alg` field                   | "Invalid header: missing algorithm"       |

## Sample Token for Testing

A valid JWT for the "Try Example" feature:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE4OTM0NTYwMDAsImlzcyI6Imh0dHBzOi8vYXV0aC5leGFtcGxlLmNvbSIsImF1ZCI6Imh0dHBzOi8vYXBpLmV4YW1wbGUuY29tIiwicm9sZXMiOlsiYWRtaW4iLCJ1c2VyIl19.SIGNATURE_PLACEHOLDER
```

Decoded payload:
```json
{
  "sub": "1234567890",
  "name": "John Doe",
  "email": "john@example.com",
  "iat": 1516239022,
  "exp": 1893456000,
  "iss": "https://auth.example.com",
  "aud": "https://api.example.com",
  "roles": ["admin", "user"]
}
```

## Decisions Made

| Topic                    | Decision                     | Rationale                                              |
| ------------------------ | ---------------------------- | ------------------------------------------------------ |
| JWT library              | Native JS (atob + JSON)      | No dependency; decoding is simple string manipulation  |
| Signature display        | Show raw base64url string    | Cannot decode without verification; display as-is      |
| Signature verification   | Out of scope                 | Requires secret key; inspection tool only              |
| Timestamp formatting     | `Intl.DateTimeFormat`        | Browser-native, locale-aware, timezone support         |
| Claims registry          | Static lookup map            | IANA claims are well-defined, no runtime lookup needed |
| Unicode handling         | TextDecoder for safety       | Handle edge cases with non-ASCII claim values          |

## References

- [RFC 7519 - JSON Web Token (JWT)](https://datatracker.ietf.org/doc/html/rfc7519)
- [IANA JWT Claims Registry](https://www.iana.org/assignments/jwt/jwt.xhtml)
- [jwt.io - JWT Debugger](https://jwt.io/)
- [MDN: atob()](https://developer.mozilla.org/en-US/docs/Web/API/atob)
- [MDN: Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

