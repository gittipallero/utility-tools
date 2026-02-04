/**
 * ClaimRow Component
 * Displays a single JWT claim with key, label, value, and timestamp formatting.
 */

import type { EnrichedClaim } from '../../../../services/jwtConverter/types'
import styles from './ClaimRow.module.css'

interface ClaimRowProps {
    claim: EnrichedClaim
}

/**
 * Format a value for display.
 */
function formatValue(value: unknown): string {
    if (value === null) return 'null'
    if (value === undefined) return 'undefined'
    if (typeof value === 'string') return value
    if (typeof value === 'number') return String(value)
    if (typeof value === 'boolean') return value ? 'true' : 'false'
    if (Array.isArray(value)) return JSON.stringify(value)
    if (typeof value === 'object') return JSON.stringify(value, null, 2)
    return String(value)
}

export function ClaimRow({ claim }: ClaimRowProps) {
    const { key, value, label, isTimestamp, formattedTimestamp, definition } = claim

    return (
        <div className={styles.row}>
            <div className={styles.keySection}>
                <code className={styles.key}>{key}</code>
                {label && <span className={styles.label}>{label}</span>}
                {definition && (
                    <span className={`${styles.category} ${styles[definition.category]}`}>
                        {definition.category}
                    </span>
                )}
            </div>
            <div className={styles.valueSection}>
                <span className={styles.value}>{formatValue(value)}</span>
                {isTimestamp && formattedTimestamp && (
                    <div className={styles.timestamps}>
                        <div className={styles.timestamp}>
                            <span className={styles.timestampLabel}>Local:</span>
                            <span className={styles.timestampValue}>{formattedTimestamp.localFormatted}</span>
                        </div>
                        <div className={styles.timestamp}>
                            <span className={styles.timestampLabel}>UTC:</span>
                            <span className={styles.timestampValue}>{formattedTimestamp.utcFormatted}</span>
                        </div>
                        {formattedTimestamp.isExpired && key === 'exp' && (
                            <span className={styles.expiredBadge}>Expired</span>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

