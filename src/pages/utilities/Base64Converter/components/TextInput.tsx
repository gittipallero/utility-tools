/**
 * TextInput Component
 * Textarea with label, placeholder, and optional copy button.
 */

import styles from './TextInput.module.css';

interface TextInputProps {
  value: string;
  placeholder: string;
  label: string;
  readOnly?: boolean;
  error?: string | null;
  onChange?: (value: string) => void;
  onCopy?: () => void;
  showCopyButton?: boolean;
}

export function TextInput({
  value,
  placeholder,
  label,
  readOnly = false,
  error,
  onChange,
  onCopy,
  showCopyButton = false,
}: TextInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.labelRow}>
        <label className={styles.label}>{label}</label>
        {showCopyButton && value && (
          <button
            type="button"
            className={styles.copyButton}
            onClick={onCopy}
            aria-label={`Copy ${label.toLowerCase()}`}
          >
            Copy
          </button>
        )}
      </div>
      <textarea
        className={`${styles.textarea} ${error ? styles.error : ''} ${readOnly ? styles.readOnly : ''}`}
        value={value}
        placeholder={placeholder}
        readOnly={readOnly}
        onChange={handleChange}
        rows={8}
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
      {error && <div className={styles.errorMessage}>{error}</div>}
    </div>
  );
}
