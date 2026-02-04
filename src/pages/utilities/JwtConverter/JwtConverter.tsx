/**
 * JWT Converter Utility Component
 * Feature: 003-jwt-converter
 *
 * Decodes JWT tokens and displays header, payload, and signature components
 * with human-readable claim labels and timestamp formatting.
 */

import { useState, useMemo } from 'react'
import styles from './JwtConverter.module.css'
import { TokenInput } from './components/TokenInput'
import { DecodedSection } from './components/DecodedSection'
import {
  decodeJwt,
  enrichClaims,
  validateJwtStructure,
  getSampleToken,
} from '../../../services/jwtConverter/jwtDecoder'

/**
 * JWT Converter utility component.
 * Provides JWT token decoding with validation and formatted display.
 */
export function JwtConverter() {
  // State
  const [tokenInput, setTokenInput] = useState('')
  const [copyFeedback, setCopyFeedback] = useState<{
    section: 'header' | 'payload'
    message: string
  } | null>(null)

  // Derived values
  const decodeResult = useMemo(() => {
    const trimmed = tokenInput.trim()
    if (!trimmed) return null
    return decodeJwt(trimmed)
  }, [tokenInput])

  const validationResult = useMemo(() => {
    const trimmed = tokenInput.trim()
    if (!trimmed) return null
    return validateJwtStructure(trimmed)
  }, [tokenInput])

  const enrichedClaims = useMemo(() => {
    if (!decodeResult?.success) return null
    return enrichClaims(decodeResult.payload)
  }, [decodeResult])

  // Handlers
  const handleTryExample = () => {
    setTokenInput(getSampleToken())
  }

  const handleCopyHeader = async () => {
    if (!decodeResult?.success) return
    const json = JSON.stringify(decodeResult.header, null, 2)
    await navigator.clipboard.writeText(json)
    setCopyFeedback({ section: 'header', message: 'Copied!' })
    setTimeout(() => setCopyFeedback(null), 2000)
  }

  const handleCopyPayload = async () => {
    if (!decodeResult?.success) return
    const json = JSON.stringify(decodeResult.payload, null, 2)
    await navigator.clipboard.writeText(json)
    setCopyFeedback({ section: 'payload', message: 'Copied!' })
    setTimeout(() => setCopyFeedback(null), 2000)
  }

  const hasInput = tokenInput.trim().length > 0

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>JWT Converter</h1>
      <p className={styles.description}>
        Decode and inspect JSON Web Tokens (JWT). Paste a token to view its header, payload, and
        signature with human-readable claim labels.
      </p>

      {/* Token Input */}
      <TokenInput value={tokenInput} onChange={setTokenInput} onTryExample={handleTryExample} />

      {/* Validation Status */}
      {hasInput && validationResult && (
        <div className={styles.validationStatus}>
          {validationResult.isValid ? (
            <>
              <span className={`${styles.badge} ${styles.validBadge}`}>✓ Valid Structure</span>
              {validationResult.isExpired && (
                <span className={`${styles.badge} ${styles.expiredBadge}`}>⏱ Expired</span>
              )}
            </>
          ) : (
            <span className={`${styles.badge} ${styles.invalidBadge}`}>✗ Invalid Structure</span>
          )}
        </div>
      )}

      {/* Error Display */}
      {hasInput && decodeResult && !decodeResult.success && (
        <div className={styles.error} role="alert">
          <strong>Error:</strong> {decodeResult.error.message}
          {decodeResult.error.segment && (
            <span className={styles.errorSegment}>
              {' '}
              (in {decodeResult.error.segment} segment)
            </span>
          )}
        </div>
      )}

      {/* Decoded Sections */}
      {decodeResult?.success && (
        <div className={styles.decodedSections}>
          {/* Header Section */}
          <DecodedSection
            title="Header"
            data={decodeResult.header}
            onCopy={handleCopyHeader}
            copyLabel={copyFeedback?.section === 'header' ? copyFeedback.message : 'Copy'}
          />

          {/* Payload Section */}
          <DecodedSection
            title="Payload"
            data={decodeResult.payload}
            claims={enrichedClaims ?? undefined}
            onCopy={handleCopyPayload}
            copyLabel={copyFeedback?.section === 'payload' ? copyFeedback.message : 'Copy'}
          />

          {/* Signature Section */}
          <DecodedSection title="Signature" data={decodeResult.signature} />
        </div>
      )}

      {/* Empty State */}
      {!hasInput && (
        <div className={styles.emptyState}>
          <p>Enter a JWT token above to decode it, or click "Try Example" to see how it works.</p>
        </div>
      )}
    </div>
  )
}

