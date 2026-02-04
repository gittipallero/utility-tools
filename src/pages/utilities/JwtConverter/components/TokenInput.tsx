/**
 * TokenInput Component
 * Textarea for JWT token input with "Try Example" button.
 */

import styles from './TokenInput.module.css'

interface TokenInputProps {
  value: string
  onChange: (value: string) => void
  onTryExample?: () => void
}

export function TokenInput({ value, onChange, onTryExample }: TokenInputProps) {
  return (
    <div className={styles.container}>
      <div className={styles.labelRow}>
        <label htmlFor="jwt-input" className={styles.label}>
          JWT Token
        </label>
        {onTryExample && (
          <button
            type="button"
            className={styles.tryExampleButton}
            onClick={onTryExample}
            aria-label="Load example JWT token"
          >
            Try Example
          </button>
        )}
      </div>
      <textarea
        id="jwt-input"
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your JWT token here...

Example format:
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
        rows={6}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
    </div>
  )
}

