/**
 * DecodedSection Component
 * Displays a JWT section (header, payload, or signature) with formatted JSON
 * and optional claims list for payload.
 */

import { useState } from 'react'
import type { EnrichedClaim } from '../../../../services/jwtConverter/types'
import { ClaimRow } from './ClaimRow'
import styles from './DecodedSection.module.css'

interface DecodedSectionProps {
  title: string
  data: object | string
  claims?: EnrichedClaim[]
  onCopy?: () => void
  copyLabel?: string
}

export function DecodedSection({ title, data, claims, onCopy, copyLabel = 'Copy' }: DecodedSectionProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!onCopy) return
    onCopy()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const jsonString = typeof data === 'string' ? data : JSON.stringify(data, null, 2)
  const isSignature = typeof data === 'string'

  return (
    <div className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {onCopy && (
          <button
            type="button"
            className={styles.copyButton}
            onClick={handleCopy}
            aria-label={`${copyLabel} ${title}`}
          >
            {copied ? '✓ Copied!' : copyLabel}
          </button>
        )}
      </div>

      {/* Claims list for payload section */}
      {claims && claims.length > 0 && (
        <div className={styles.claimsList}>
          {claims.map((claim) => (
            <ClaimRow key={claim.key} claim={claim} />
          ))}
        </div>
      )}

      {/* Raw JSON/signature display */}
      <div className={styles.jsonContainer}>
        <pre className={`${styles.json} ${isSignature ? styles.signature : ''}`}>
          <code>{jsonString}</code>
        </pre>
      </div>
    </div>
  )
}

